//! The build store: immutable, content-addressed compiled builds on disk.
//!
//! ```text
//! <root>/runtime/<revision>/   spacepress-loader.php, spacepress-runtime/, spacepress-identity/, spacepress-admin/
//! <root>/app/<hash>/           the app tree compile_sources writes, minus the runtime plugins
//! <root>/build/<id>.json       BuildManifest; <id> is the SHA-256 of these bytes
//! <root>/baseline/<id>/        what the next compile needs from build <id> apart from its code:
//!                              snapshot.json, migrations/, storage.json, and hashes.json (each
//!                              file's SHA-256). Kept apart so a lost app tree can be rebuilt
//! <root>/ready/<id>.json       written by the loader once the build initialized on this site
//! ```
//!
//! Everything is written below `<root>/.tmp/` and renamed into place, then never edited, so file
//! paths stay valid for the opcode cache. Writers and the collector hold `flock(<root>/.lock)`,
//! the same lock `SpacePress\Loader\Store` takes in PHP.
use crate::{
    bundle,
    diag::{Diag, Span},
};
use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use std::{
    collections::{BTreeMap, BTreeSet},
    fs,
    path::{Path, PathBuf},
};

pub const FORMAT: &str = "spacepress.build.v1";
pub const ASSETS_FORMAT: &str = "spacepress.assets.v1";
pub const ASSETS_FILE: &str = "assets.json";

/// Browser-served file extensions allowed outside an app's `public/` directory.
const BROWSER_ASSET_EXTENSIONS: &[&str] = &[
    "js",
    "mjs",
    "css",
    "svg",
    "png",
    "jpg",
    "jpeg",
    "gif",
    "webp",
    "avif",
    "ico",
    "bmp",
    "tif",
    "tiff",
    "apng",
    "woff",
    "woff2",
    "ttf",
    "otf",
    "eot",
    "mp4",
    "webm",
    "ogv",
    "ogg",
    "mp3",
    "wav",
    "flac",
    "aac",
    "m4a",
    "opus",
    "mov",
    "pdf",
    "wasm",
    "txt",
    "csv",
    "xml",
    "webmanifest",
    "glb",
    "gltf",
    "zip",
    "vtt",
];

/// Executable or server-configuration names and extensions that are never exposed as browser assets.
const REFUSED_ASSET_EXTENSIONS: &[&str] = &[
    "php",
    "phtml",
    "phar",
    "php3",
    "php4",
    "php5",
    "php7",
    "php8",
    "phps",
    "htaccess",
    "htpasswd",
    "ini",
    "user.ini",
];

/// Canonical browser-asset inventory written as `<tree>/assets.json`.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct AssetInventory {
    pub format: String,
    pub files: Vec<AssetEntry>,
}

/// One browser-exposed file inside a stored `runtime/<revision>/` or `app/<hash>/` tree.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct AssetEntry {
    /// Path relative to the tree root (`runtime/<revision>/` or `app/<hash>/`).
    pub path: String,
    /// Lowercase SHA-256 hex digest of the file's bytes.
    pub sha256: String,
    /// File length in bytes.
    pub size: u64,
    /// Logical bucket: `runtime`, `assets`, `client`, `public`, or `plugin`.
    pub bucket: String,
    /// True when the filename carries a content digest and may be pooled across app builds.
    pub content_addressed: bool,
    /// Shared pool path for content-addressed imported assets (e.g. `assets/<name>`).
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub shared_path: Option<String>,
}

/// Browser asset inventory references and compact URL prefixes on [`BuildManifest`].
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "camelCase", deny_unknown_fields)]
pub struct BuildAssets {
    /// `runtime/<revision>/assets.json`
    pub runtime: String,
    /// `app/<hash>/assets.json`
    pub app: String,
    /// Store-relative directory prefix -> compact directory prefix (for `Loader::asset_paths`).
    pub prefixes: BTreeMap<String, String>,
    /// Shared relative directory for content-addressed imported assets (`assets`).
    pub shared_assets: String,
}

/// One build: which runtime tree and which app tree a request mounts.
#[derive(Clone, Debug, PartialEq, Eq, Serialize, Deserialize)]
#[serde(deny_unknown_fields)]
pub struct BuildManifest {
    pub format: String,
    /// The app name (`spacepress-app-<name>`).
    pub name: String,
    /// The compiler's Cargo version.
    pub compiler: String,
    /// `runtime/<revision>/`
    pub runtime: String,
    /// `app/<hash>/`
    pub app: String,
    /// Mount `spacepress-identity` (the app has an auth collection).
    pub identity: bool,
    /// Mount `spacepress-admin`.
    pub admin: bool,
    /// The app's schema snapshot, relative to the store root.
    pub snapshot: String,
    /// The generated client directory, relative to the store root, when the app has one.
    pub client: Option<String>,
    /// `sealed: true` in the config: the only plugin slugs a host lets load, so it can enforce the
    /// list before any plugin loads (docs/sealed.md). Absent when the app isn't sealed.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub sealed: Option<Vec<String>>,
    /// The build whose snapshot and migrations this one was compiled against; null for a first build.
    #[serde(default)]
    pub baseline: Option<String>,
    /// What the build stores and how (`crate::storage`), relative to the store root.
    #[serde(default)]
    pub storage: Option<String>,
    /// The names of the jobs the app declares, sorted.
    #[serde(default)]
    pub jobs: Vec<String>,
    /// The oldest WordPress the build's runtime supports.
    #[serde(default)]
    pub wordpress: Option<String>,
    /// Browser-exposed asset inventories and compact directory prefixes.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub assets: Option<BuildAssets>,
}

#[derive(Clone, Debug)]
pub struct StoredBuild {
    pub build_id: String,
    pub runtime_revision: String,
    pub app_hash: String,
    pub manifest: BuildManifest,
}

fn failure(message: impl Into<String>) -> Diag {
    Diag::new(Span::NONE, message)
}

fn io(context: &str) -> impl Fn(std::io::Error) -> Diag + '_ {
    move |error| failure(format!("build store: {context}: {error}"))
}

fn hex(digest: impl AsRef<[u8]>) -> String {
    digest.as_ref().iter().map(|b| format!("{b:02x}")).collect()
}

/// Build IDs, revisions and app hashes are lowercase SHA-256 hex.
pub fn valid_id(id: &str) -> bool {
    id.len() == 64 && id.bytes().all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
}

/// URL-safe base64 (no padding) of the first 96 bits (12 bytes) of a 64-char SHA-256 hex digest.
/// Matches `Loader::asset_paths` and Spacefast's `short_immutable_asset_name`.
pub fn compact_token(sha256_hex: &str) -> Option<String> {
    if !valid_id(sha256_hex) {
        return None;
    }
    const ALPHABET: &[u8; 64] = b"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
    let mut bytes = [0u8; 12];
    let raw = sha256_hex.as_bytes();
    for i in 0..12 {
        let hi = hex_nibble(raw[i * 2])?;
        let lo = hex_nibble(raw[i * 2 + 1])?;
        bytes[i] = (hi << 4) | lo;
    }
    let mut out = String::with_capacity(16);
    for chunk in bytes.chunks_exact(3) {
        let n = ((chunk[0] as u32) << 16) | ((chunk[1] as u32) << 8) | (chunk[2] as u32);
        out.push(ALPHABET[((n >> 18) & 0x3f) as usize] as char);
        out.push(ALPHABET[((n >> 12) & 0x3f) as usize] as char);
        out.push(ALPHABET[((n >> 6) & 0x3f) as usize] as char);
        out.push(ALPHABET[(n & 0x3f) as usize] as char);
    }
    Some(out)
}

fn hex_nibble(b: u8) -> Option<u8> {
    match b {
        b'0'..=b'9' => Some(b - b'0'),
        b'a'..=b'f' => Some(b - b'a' + 10),
        _ => None,
    }
}

fn is_safe_asset_relative_path(path: &str) -> bool {
    if path.is_empty() || path.starts_with('/') || path.contains('\\') || path.bytes().any(|b| b < 0x20 || b == 0x7f) {
        return false;
    }
    for seg in path.split('/') {
        if seg.is_empty()
            || seg == "."
            || seg == ".."
            || seg.starts_with('.')
            || seg.contains(':')
            || seg.ends_with('.')
            || seg.ends_with(' ')
        {
            return false;
        }
    }
    true
}

fn has_refused_asset_name(path: &str) -> bool {
    let base = path.rsplit('/').next().unwrap_or(path).to_ascii_lowercase();
    if REFUSED_ASSET_EXTENSIONS.contains(&base.as_str()) {
        return true;
    }
    base.split('.').any(|part| REFUSED_ASSET_EXTENSIONS.contains(&part))
}

fn has_browser_asset_extension(path: &str) -> bool {
    let Some(ext) = Path::new(path).extension().and_then(|e| e.to_str()) else {
        return false;
    };
    BROWSER_ASSET_EXTENSIONS.contains(&ext.to_ascii_lowercase().as_str())
}

fn is_content_addressed_asset_filename(name: &str) -> bool {
    if name.contains('/') {
        return false;
    }
    let Some((stem, ext)) = name.rsplit_once('.') else {
        return false;
    };
    if ext.is_empty() || !ext.bytes().all(|b| b.is_ascii_alphanumeric()) {
        return false;
    }
    let Some((prefix, digest)) = stem.rsplit_once('-') else {
        return false;
    };
    !prefix.is_empty()
        && prefix
            .bytes()
            .all(|b| b.is_ascii_alphanumeric() || matches!(b, b'_' | b'.' | b'-'))
        && (12..=16).contains(&digest.len())
        && digest.bytes().all(|b| b.is_ascii_digit() || (b'a'..=b'f').contains(&b))
}

/// Build the canonical browser-asset inventory for a `runtime` or `app` tree.
pub(crate) fn build_asset_inventory<'a>(
    kind: &str,
    app_name: Option<&str>,
    files: impl IntoIterator<Item = (&'a str, &'a [u8])>,
) -> AssetInventory {
    let mut entries = Vec::new();
    let app_prefix = app_name.map(|name| format!("plugins/spacepress-app-{name}/"));
    for (path, bytes) in files {
        if path == ASSETS_FILE || !is_safe_asset_relative_path(path) || has_refused_asset_name(path) {
            continue;
        }
        let classification = match kind {
            "runtime" => has_browser_asset_extension(path).then_some(("runtime", false, None)),
            "app" => {
                if !path.starts_with("plugins/") {
                    None
                } else if let Some(rest) = app_prefix.as_deref().and_then(|p| path.strip_prefix(p)) {
                    if let Some(sub) = rest.strip_prefix("public/") {
                        if !sub.is_empty() {
                            Some(("public", false, None))
                        } else {
                            None
                        }
                    } else if let Some(sub) = rest.strip_prefix("sp/app/assets/") {
                        if has_browser_asset_extension(path) {
                            let ca = is_content_addressed_asset_filename(sub);
                            let shared = ca.then(|| format!("assets/{sub}"));
                            Some(("assets", ca, shared))
                        } else {
                            None
                        }
                    } else if rest.starts_with("sp/app/client/") && has_browser_asset_extension(path) {
                        Some(("client", false, None))
                    } else if has_browser_asset_extension(path) {
                        Some(("plugin", false, None))
                    } else {
                        None
                    }
                } else if has_browser_asset_extension(path) {
                    Some(("plugin", false, None))
                } else {
                    None
                }
            }
            _ => None,
        };
        let Some((bucket, content_addressed, shared_path)) = classification else {
            continue;
        };
        entries.push(AssetEntry {
            path: path.to_owned(),
            sha256: hex(Sha256::digest(bytes)),
            size: bytes.len() as u64,
            bucket: bucket.to_owned(),
            content_addressed,
            shared_path,
        });
    }
    entries.sort_by(|a, b| a.path.cmp(&b.path));
    AssetInventory {
        format: ASSETS_FORMAT.into(),
        files: entries,
    }
}

fn build_assets(name: &str, runtime_revision: &str, app_hash: &str) -> BuildAssets {
    let runtime_token = compact_token(runtime_revision).expect("valid runtime revision");
    let app_token = compact_token(app_hash).expect("valid app hash");
    let app_plugin = format!("app/{app_hash}/plugins/spacepress-app-{name}");
    let mut prefixes = BTreeMap::new();
    prefixes.insert(format!("runtime/{runtime_revision}"), format!("r-{runtime_token}"));
    prefixes.insert(format!("{app_plugin}/sp/app/assets"), format!("{app_token}/assets"));
    prefixes.insert(format!("{app_plugin}/sp/app/client"), format!("{app_token}/client"));
    prefixes.insert(format!("{app_plugin}/public"), format!("{app_token}/public"));
    BuildAssets {
        runtime: format!("runtime/{runtime_revision}/{ASSETS_FILE}"),
        app: format!("app/{app_hash}/{ASSETS_FILE}"),
        prefixes,
        shared_assets: "assets".into(),
    }
}

/// Paths and bytes, in path order: the same digest for the same tree wherever it is written.
fn digest<'a>(files: impl IntoIterator<Item = (&'a str, &'a [u8])>) -> String {
    let mut sorted: Vec<_> = files.into_iter().collect();
    sorted.sort_by(|a, b| a.0.cmp(b.0));
    let mut hash = Sha256::new();
    for (path, bytes) in sorted {
        hash.update(path.as_bytes());
        hash.update([0]);
        hash.update((bytes.len() as u64).to_be_bytes());
        hash.update(bytes);
    }
    hex(hash.finalize())
}

pub(crate) fn tree_files(root: &Path) -> std::io::Result<Vec<(String, Vec<u8>)>> {
    fn walk(root: &Path, dir: &Path, out: &mut Vec<(String, Vec<u8>)>) -> std::io::Result<()> {
        for entry in fs::read_dir(dir)? {
            let entry = entry?;
            let kind = entry.file_type()?;
            let path = entry.path();
            if kind.is_dir() {
                walk(root, &path, out)?;
            } else if kind.is_file() {
                let rel = path
                    .strip_prefix(root)
                    .expect("below root")
                    .to_string_lossy()
                    .replace('\\', "/");
                out.push((rel, fs::read(&path)?));
            } else {
                return Err(std::io::Error::other(format!("{} is not a file", path.display())));
            }
        }
        Ok(())
    }
    let mut out = Vec::new();
    walk(root, root, &mut out)?;
    Ok(out)
}

fn tree_digest(root: &Path) -> std::io::Result<String> {
    let files = tree_files(root)?;
    Ok(digest(files.iter().map(|(p, b)| (p.as_str(), b.as_slice()))))
}

/// The revision of the resolved PHP runtime tree.
pub(crate) fn try_runtime_revision() -> std::io::Result<String> {
    let tree = crate::emit::runtime_tree()?;
    Ok(digest(tree.iter().map(|(p, b)| (p.as_str(), b.as_slice()))))
}

/// The revision of the resolved PHP runtime tree.
pub fn runtime_revision() -> String {
    try_runtime_revision().expect("runtime assets available")
}

struct Store {
    root: PathBuf,
    _lock: fs::File,
}

impl Store {
    fn open(root: &Path) -> Result<Self, Diag> {
        for dir in ["runtime", "app", "build", "baseline", "ready", ".tmp"] {
            fs::create_dir_all(root.join(dir)).map_err(io("create"))?;
        }
        let lock = fs::OpenOptions::new()
            .create(true)
            .truncate(false)
            .write(true)
            .open(root.join(".lock"))
            .map_err(io("open lock"))?;
        lock.lock().map_err(io("lock"))?;
        Ok(Self {
            root: root.to_path_buf(),
            _lock: lock,
        })
    }

    /// A fresh private directory name below `.tmp/`.
    fn staging(&self, purpose: &str) -> PathBuf {
        use std::sync::atomic::{AtomicU64, Ordering};
        static COUNTER: AtomicU64 = AtomicU64::new(0);
        let nanos = std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH)
            .map(|d| d.as_nanos())
            .unwrap_or_default();
        self.root.join(".tmp").join(format!(
            "{purpose}-{}-{nanos}-{}",
            std::process::id(),
            COUNTER.fetch_add(1, Ordering::Relaxed)
        ))
    }

    /// Rename `staged` to `target` unless `target` exists; a staged duplicate is removed.
    fn publish(&self, staged: &Path, target: &Path) -> Result<(), Diag> {
        if target.exists() {
            remove(staged).map_err(io("remove duplicate"))?;
        } else {
            fs::rename(staged, target).map_err(io("publish"))?;
        }
        Ok(())
    }

    fn manifest(&self, id: &str) -> Result<BuildManifest, Diag> {
        if !valid_id(id) {
            return Err(failure(format!("build store: invalid build id {id:?}")));
        }
        let bytes = fs::read(self.root.join("build").join(format!("{id}.json")))
            .map_err(|e| failure(format!("build store: unknown build {id}: {e}")))?;
        if hex(Sha256::digest(&bytes)) != id {
            return Err(failure(format!("build store: build {id} does not match its id")));
        }
        serde_json::from_slice(&bytes).map_err(|e| failure(format!("build store: build {id}: {e}")))
    }

    fn ids(&self, dir: &str) -> Result<Vec<String>, Diag> {
        let mut ids = Vec::new();
        for entry in fs::read_dir(self.root.join(dir)).map_err(io("list"))? {
            let name = entry.map_err(io("list"))?.file_name().to_string_lossy().into_owned();
            let id = name
                .strip_suffix(".json")
                .or_else(|| name.strip_suffix(".php"))
                .unwrap_or(&name);
            if valid_id(id) {
                ids.push(name);
            }
        }
        ids.sort();
        Ok(ids)
    }
}

fn remove(path: &Path) -> std::io::Result<()> {
    if fs::symlink_metadata(path)?.is_dir() {
        fs::remove_dir_all(path)
    } else {
        fs::remove_file(path)
    }
}

fn write_runtime(store: &Store) -> Result<String, Diag> {
    let tree = crate::emit::runtime_tree().map_err(io("load runtime"))?;
    let revision = digest(tree.iter().map(|(p, b)| (p.as_str(), b.as_slice())));
    let target = store.root.join("runtime").join(&revision);
    if target.is_dir() {
        return Ok(revision);
    }
    let staged = store.staging("runtime");
    for (rel, bytes) in tree.iter() {
        crate::emit::write(&staged.join(rel), bytes).map_err(io("write runtime"))?;
    }
    store.publish(&staged, &target)?;
    Ok(revision)
}

/// Compile captured sources into the store at `root` and record one build.
///
/// `previous` is the build ID whose schema snapshot and migrations are the baseline. The runtime
/// tree is written only when its revision is new, and the app tree only when its hash is new.
pub fn compile_to_store(
    sources: &Path,
    root: &Path,
    assets: &Path,
    previous: Option<&str>,
) -> Result<StoredBuild, Diag> {
    let store = Store::open(root)?;
    let baseline = previous
        .map(|id| store.manifest(id).map(|m| (id, root.join("app").join(m.app))))
        .transpose()?;
    compile_in(
        store,
        sources,
        assets,
        baseline.as_ref().map(|(id, dir)| (*id, dir.as_path())),
    )
}

/// [`compile_to_store`] against a baseline that is not in this store: `baseline` is the previous
/// build's ID and a directory holding its `snapshot.json` and `migrations/`. For a store that is not
/// the one the site serves from (`spacepress push` compiles locally against what the site sent).
#[cfg(feature = "cli")]
pub(crate) fn compile_to_store_against(
    sources: &Path,
    root: &Path,
    assets: &Path,
    baseline: Option<(&str, &Path)>,
) -> Result<StoredBuild, Diag> {
    if let Some((id, _)) = baseline
        && !valid_id(id)
    {
        return Err(failure(format!("build store: invalid build id {id:?}")));
    }
    compile_in(Store::open(root)?, sources, assets, baseline)
}

fn compile_in(
    store: Store,
    sources: &Path,
    assets: &Path,
    baseline: Option<(&str, &Path)>,
) -> Result<StoredBuild, Diag> {
    let root = store.root.clone();
    let root = root.as_path();
    let previous = baseline.map(|(id, _)| id);
    let baseline = baseline.map(|(_, dir)| dir.to_path_buf());
    let staged = store.staging("app");
    let compiled = match bundle::compile_tree(sources, &staged, assets, baseline.as_deref(), false) {
        Ok(compiled) => compiled,
        Err(error) => {
            let _ = remove(&staged);
            return Err(error);
        }
    };
    let staged_files = tree_files(&staged).map_err(io("scan app assets"))?;
    let app_inventory = build_asset_inventory(
        "app",
        Some(&compiled.name),
        staged_files.iter().map(|(p, b)| (p.as_str(), b.as_slice())),
    );
    let mut app_inventory_bytes =
        serde_json::to_vec_pretty(&app_inventory).expect("app asset inventory serializes");
    app_inventory_bytes.push(b'\n');
    fs::write(staged.join(ASSETS_FILE), &app_inventory_bytes).map_err(io("write app assets"))?;
    let app_hash = tree_digest(&staged).map_err(io("hash app"))?;
    let client = staged.join("client").is_dir().then(|| format!("app/{app_hash}/client"));
    store.publish(&staged, &root.join("app").join(&app_hash))?;
    let runtime_revision = write_runtime(&store)?;
    let assets = build_assets(&compiled.name, &runtime_revision, &app_hash);
    let manifest = BuildManifest {
        format: FORMAT.into(),
        name: compiled.name,
        compiler: bundle::VERSION.into(),
        runtime: runtime_revision.clone(),
        app: app_hash.clone(),
        identity: compiled.identity,
        admin: compiled.admin,
        snapshot: format!("app/{app_hash}/snapshot.json"),
        client,
        sealed: compiled.sealed,
        baseline: previous.map(str::to_owned),
        storage: Some(format!("app/{app_hash}/{}", crate::storage::FILE)),
        jobs: compiled.jobs,
        wordpress: Some(crate::platform::WORDPRESS.into()),
        assets: Some(assets),
    };
    let bytes = serde_json::to_vec_pretty(&manifest).expect("manifest serializes");
    let build_id = hex(Sha256::digest(&bytes));
    let target = root.join("build").join(format!("{build_id}.json"));
    if !target.exists() {
        let staged = store.staging("build");
        fs::write(&staged, &bytes).map_err(io("write build"))?;
        store.publish(&staged, &target)?;
    }
    // Emit an OPcache-resident PHP twin (`build/<id>.php`) so managed live requests avoid
    // reading JSON + SHA-256 hashing + json_decode on every request.
    let target_php = root.join("build").join(format!("{build_id}.php"));
    if !target_php.exists() {
        let manifest_val = serde_json::to_value(&manifest).expect("manifest value serializes");
        let php = format!(
            "<?php\n\n// Generated by SpacePress build store. Do not edit.\n\ndeclare(strict_types=1);\n\nreturn {};\n",
            crate::compile::php_json(&serde_json::json!({
                "_id": build_id,
                "_jsonBytes": bytes.len(),
                "manifest": manifest_val,
            }))
        );
        let staged_php = store.staging("build-php");
        fs::write(&staged_php, php.as_bytes()).map_err(io("write build php"))?;
        store.publish(&staged_php, &target_php)?;
    }
    write_baseline(&store, &build_id, &root.join("app").join(&app_hash))?;
    Ok(StoredBuild {
        build_id,
        runtime_revision,
        app_hash,
        manifest,
    })
}

/// `baseline/<build>/`: the app tree's snapshot, migrations and storage description, and
/// `hashes.json` mapping each of those paths to its SHA-256. Written once, like everything else.
fn write_baseline(store: &Store, build_id: &str, app: &Path) -> Result<(), Diag> {
    let target = store.root.join("baseline").join(build_id);
    if target.is_dir() {
        return Ok(());
    }
    let staged = store.staging("baseline");
    let mut hashes = serde_json::Map::new();
    let mut files: Vec<(String, Vec<u8>)> = Vec::new();
    for name in ["snapshot.json", crate::storage::FILE] {
        files.push((name.into(), fs::read(app.join(name)).map_err(io("read baseline"))?));
    }
    let migration_files = tree_files(&app.join("migrations")).map_err(io("read baseline"))?;
    for (rel, bytes) in migration_files {
        files.push((format!("migrations/{rel}"), bytes));
    }
    files.sort_by(|a, b| a.0.cmp(&b.0));
    fs::create_dir_all(staged.join("migrations")).map_err(io("write baseline"))?;
    for (rel, bytes) in &files {
        let path = staged.join(rel);
        if let Some(parent) = path.parent() {
            fs::create_dir_all(parent).map_err(io("write baseline"))?;
        }
        fs::write(&path, bytes).map_err(io("write baseline"))?;
        hashes.insert(rel.clone(), hex(Sha256::digest(bytes)).into());
    }
    let mut manifest = serde_json::to_vec_pretty(&serde_json::Value::Object(hashes)).expect("hashes serialize");
    manifest.push(b'\n');
    fs::write(staged.join("hashes.json"), manifest).map_err(io("write baseline"))?;
    store.publish(&staged, &target)
}

/// Keep exactly the builds in `keep`; remove every other build manifest and ready marker, and every
/// runtime and app directory no kept build references. Returns the removed paths. With `dry_run`,
/// removes nothing.
///
/// The store never decides what to keep. The host passes the builds of every version it still
/// serves (on a host with immutable versions: every version not deleted), including a candidate it
/// is finalizing, and calls this only after a version is deleted.
pub fn store_gc(root: &Path, keep: &[&str], dry_run: bool) -> Result<Vec<PathBuf>, Diag> {
    let store = Store::open(root)?;
    let kept: BTreeSet<String> = keep.iter().map(|id| (*id).to_owned()).collect();
    let mut runtimes = BTreeSet::new();
    let mut apps = BTreeSet::new();
    for id in &kept {
        // An unknown kept ID is a caller mistake; collecting around it could delete a live build.
        let manifest = store.manifest(id)?;
        runtimes.insert(manifest.runtime);
        apps.insert(manifest.app);
    }
    let mut doomed = Vec::new();
    for (dir, live) in [
        ("build", &kept),
        ("ready", &kept),
        ("runtime", &runtimes),
        ("app", &apps),
    ] {
        for name in store.ids(dir)? {
            let id = name
                .strip_suffix(".json")
                .or_else(|| name.strip_suffix(".php"))
                .unwrap_or(&name);
            if !live.contains(id) {
                doomed.push(root.join(dir).join(name));
            }
        }
    }
    if !dry_run {
        for path in &doomed {
            // Rename out of the store first: a reader sees the whole directory or none of it.
            let trash = store.staging("gc");
            fs::rename(path, &trash).map_err(io("collect"))?;
            remove(&trash).map_err(io("collect"))?;
        }
        // Staging left by an interrupted writer; every live writer holds the lock we hold.
        for entry in fs::read_dir(root.join(".tmp")).map_err(io("list staging"))? {
            remove(&entry.map_err(io("list staging"))?.path()).map_err(io("clear staging"))?;
        }
    }
    Ok(doomed)
}
