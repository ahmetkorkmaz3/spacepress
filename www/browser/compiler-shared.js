// Shared lazy singleton loaders for the in-browser Rust/OXC WASM compiler, file tree bundle,
// and per-example Playground catalog modules. Both <sp-play> and <sp-sandbox> reuse the same
// instantiated compiler so compiler.wasm is fetched once.
import { Compiler } from "../lib/compiler.ts";

const base = new URL(".", import.meta.url);
let compilerPromise;
let treesPromise;
let legacyCatalogPromise;
const examplePromises = new Map();

export function loadCompiler() {
  if (!compilerPromise) {
    compilerPromise = Compiler.load(fetch(new URL("compiler.wasm", base)));
    // Observe failures even while the example is loading. Let the next attempt fetch again.
    compilerPromise.catch(() => { compilerPromise = undefined; });
  }
  return compilerPromise;
}

export function loadTrees() {
  // An older tab can outlive the hashed tree bundle. Use native file controls then.
  treesPromise ??= import(new URL(SP_TREES, base).href).catch(() => null);
  return treesPromise;
}

export function filePicker(host, label, paths, selected, onSelect) {
  const picker = document.createElement("select");
  picker.setAttribute("aria-label", label);
  picker.style.maxWidth = "100%";
  picker.append(...paths.map((path) => new Option(path, path)));
  picker.value = selected;
  picker.onchange = () => onSelect(picker.value);
  host.replaceChildren(picker);
}

export function getPlayIndex() {
  return SP_PLAY_INDEX;
}

async function fetchLegacyCatalog() {
  let response = await fetch(new URL("play-data-v2.json", base));
  // A tab can outlive a rollback to a release with only the text catalog.
  if (response.status === 404) response = await fetch(new URL("play-data.json", base));
  if (!response.ok) throw new Error(`Could not load playground data (HTTP ${response.status})`);
  return response.json();
}

async function fetchExample(name) {
  const entry = SP_PLAY_INDEX.examples[name];
  try {
    const mod = await import(new URL(entry.file, base).href);
    return { example: mod.default, plugins: SP_PLAY_INDEX.plugins, platform: SP_PLAY_INDEX.platform };
  } catch {
    // Older releases or rollbacks only have the JSON catalogs.
    legacyCatalogPromise ??= fetchLegacyCatalog().catch((error) => {
      legacyCatalogPromise = undefined;
      throw error;
    });
    const data = await legacyCatalogPromise;
    if (!Object.hasOwn(data.examples, name)) throw new Error(`Unknown playground example "${name}"`);
    return { example: data.examples[name], plugins: data.plugins, platform: data.platform };
  }
}

export function loadPlayExample(name) {
  if (!examplePromises.has(name)) {
    const promise = fetchExample(name);
    examplePromises.set(name, promise);
    promise.catch(() => examplePromises.delete(name));
  }
  return examplePromises.get(name);
}
