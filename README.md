# SpacePress

**The TypeScript framework that compiles directly to WordPress.**

Write schemas, access rules, queries and mutations, background jobs, HTTP routes, and TSX pages in TypeScript. SpacePress compiles your project with Rust and [oxc](https://oxc.rs) into readable PHP, forward-only SQL migrations, OpenAPI 3.1, a typed client, and standard WordPress plugins — with **no Node.js in production**.

[spacepress.dev](https://spacepress.dev) · [Docs](https://spacepress.dev/docs) · [Browser Playground](https://spacepress.dev/play) · [Contributing](CONTRIBUTING.md)

---

## Why SpacePress

- **TypeScript in, standard WordPress out.** Production runs on standard WordPress 7.1+ and PHP 8.2+ (MySQL 8.0+, MariaDB 10.11+, or SQLite). The compiler emits readable, inspectable GPL-2.0-or-later PHP plugins — no proprietary server runtime, no Node process to operate, and no host lock-in.
- **Native WordPress pages by default, headless when you want it.** Server-rendered TSX pages, layouts, progressive forms, and `"use client"` islands (compiled to the WordPress Interactivity API) run directly inside WordPress. Every build also emits OpenAPI 3.1 and a typed client (`spacepress/client`, `spacepress/react`) for external frontends and [`@spacepress/astro`](packages/astro/README.md), or exports static HTML with `spacepress export`.
- **Both WordPress content and real SQL tables.** Store editorial content as WordPress posts (`collection()`, `extend("posts")`) for Gutenberg, revisions, comments, and Markdown sync, right alongside custom relational SQL tables (`table()`) with compound indexes and forward-only migrations.
- **Compile-time safety.** Schemas, queries, handlers, forms, and routes are type-checked against your data model before a line of PHP runs. Unsupported constructs fail at build time with `file:line:col` diagnostics instead of runtime surprises.

---

## Quick Start

Requires **Node.js 22+**. Prebuilt native Rust compiler binaries install automatically via npm on macOS and Linux (`arm64` / `x64`) — no Rust toolchain or Docker required (`spacepress dev` requires glibc on Linux for WordPress Studio).

```bash
npm create spacepress@0.3.2 my-app
cd my-app
npm run dev
```

`npm run dev` runs `spacepress dev`: it compiles your TypeScript, boots a local WordPress + SQLite site (PHP 8.4 via WordPress Studio CLI), activates the generated plugins, and rebuilds on save. Open the printed URL for your site and `/wp-admin/new/` for SpacePress Admin.

- **Zero-config Markdown:** A directory containing only `.md` files also builds with `spacepress build` — no `spacepress.config.ts` or `package.json` required.
- **Coding agents:** `create-spacepress` runs `spacepress init` automatically to generate `AGENTS.md`, `.mcp.json`, and 10 agent skills. Run `spacepress mcp` for a stdio MCP server with version-matched docs and live compiler checks, or point an agent at [`spacepress.dev/start.md`](https://spacepress.dev/start.md) and [`spacepress.dev/rules.md`](https://spacepress.dev/rules.md).

---

## What a SpacePress App Looks Like

### 1. Define schemas, access rules, hooks, and jobs

```ts
// spacepress.config.ts
import { defineConfig } from "spacepress";

export default defineConfig({ name: "my-app", seed: true });
```

```ts
// sp/schema.ts
import { extend, f, job, table } from "spacepress";

// Runs on WordPress Action Scheduler with retries and dedupe keys
export const notifyTask = job({ retries: 3 }, async ({ db }, { taskId }: { taskId: number }) => {
  await db.tasks.get(taskId);
});

// Extend native WordPress posts with typed fields, Markdown sync, and comments
export const posts = extend("posts", {
  fields: {
    subtitle: f.text().max(200).optional(),
  },
  sync: "content/posts/*.md",
  comments: { moderation: "first-time", threaded: 2 },
});

// Relational SQL table with forward-only migrations, declarative access, and hooks
export const tasks = table({
  title: f.text().min(1).max(120),
  done: f.boolean().default(false),
  postId: f.ref(posts).optional().onDelete("cascade"),
}, {
  access: {
    read: "anyone",
    create: "authenticated",
    update: "authenticated",
    delete: "editor",
  },
}).on({
  async afterCreate({ row }) {
    // Queued inside the write transaction; delivered after commit on Action Scheduler
    await notifyTask.enqueue({ taskId: row.id }, { key: `task-${row.id}` });
  },
});
```

### 2. Write server mutations and queries

Every `.ts` file under `sp/` (outside reserved folders) is compiled automatically. The handler receives the context first and validated input second. Pick the columns callers can supply. Here `tasks.title` carries its length limits into the mutation and the generated client infers the input type.

To share inputs across actions, define a plain object like `const shape = { title: tasks.title }`. With `f` imported from `"spacepress"`, `f.input<typeof shape>` describes what callers can send and `f.infer<typeof shape>` describes what handlers receive after defaults apply.

```ts
// sp/server.ts
import { mutation } from "spacepress";
import { tasks } from "./schema";
import { HttpError } from "spacepress/server";

// Exposed as POST /wp-json/spacepress/v1/actions/createTask and as a WordPress Ability
export const createTask = mutation(
  { access: "authenticated", input: { title: tasks.title } },
  async ({ db }, { title }) => {
    const trimmed = title.trim();
    if (!trimmed) throw new HttpError(422, "invalid_input", "Enter a task title", "/title");
    return await db.tasks.create({ title: trimmed });
  },
);
```

### 3. Render TSX pages and progressive forms

Pages in `sp/app/` compile directly to PHP and receive a visitor-scoped `db`. Forms bound to a mutation work with zero JavaScript and enhance automatically when scripts load.

```tsx
// sp/app/page.tsx
import { useFormState, type PageProps } from "spacepress/app";
import { createTask } from "../server";

export const metadata = { title: "Home" };

export default async function Home({ db }: PageProps) {
  const latest = await db.tasks.list({ orderBy: { id: "desc" }, limit: 10 });
  const form = useFormState(createTask);

  return (
    <main>
      <h1>Latest tasks</h1>
      <ul>
        {latest.map((task) => <li key={task.id}>{task.title}</li>)}
      </ul>
      <form action={createTask}>
        <label htmlFor="task-title">Task</label>
        <input id="task-title" name="title" defaultValue={form.values.title ?? ""} required maxLength={120} />
        <button type="submit">Add task</button>
      </form>
      {form.error && <p role="alert">{form.error.fields.title ?? form.error.message}</p>}
      {form.result && <p role="status">Added: {form.result.title}</p>}
    </main>
  );
}
```

Add `"use client"` to any component in `sp/components/` to compile it to a WordPress Interactivity API module using React hooks (`useState`), SpacePress hooks (`useMutation`, `useLive`, `sharedState` from `"spacepress/react"`), and generated API references from `#sp/api`.

---

## Project Layout & Build Output

After cloning an app, run `spacepress generate` for editor types, API references, the typed client, OpenAPI and theme CSS. Both `spacepress dev` and `spacepress build` regenerate these files automatically.

In `sp/_generated/`, commit only migrations, plugin locks and any pulled `abilities.json` or `runtime-schema.json`. Set `defineConfig({ dir })` to change the `sp/` root.

```text
Authored                                 Emitted by `spacepress build`
───────────────────────────────────────  ─────────────────────────────────────────────────────
spacepress.config.ts   Config & schema   sp/_generated/
sp/                                        migrations/<id>/
  schema.ts            Kinds & tables        ops.json                   Schema ops
  server.ts            Actions & jobs        migration.sql              Forward-only SQL
  app/                                     db.d.ts, routes.d.ts         Editor types
    layout.tsx         Root layout         types/                       Per-route $types
    page.tsx           TSX pages           api.js, api.d.ts             #sp/api bridge
    api/.../route.ts   HTTP routes         openapi.json                 OpenAPI 3.1
  components/          SSR & islands       client/                      Typed TS client
content/               Markdown sync       wp-plugins.lock.json         Pinned WP plugins
emails/                React Email         plugins.lock.json            Plugin grants
public/                Static root       sp/dist/wp-content/            (gitignored)
                                           spacepress-manifest.json
                                           spacepress-deployment.json
                                           plugins/
                                             spacepress-runtime/ (+ .zip)
                                             spacepress-identity/ (+ .zip)
                                             spacepress-admin/ (+ .zip)  (unless admin: false)
                                             spacepress-app-<name>/ (+ .zip)
                                             <pinned-wp-plugins>/
                                           mu-plugins/spacepress-commerce.php (if store())
```

Inside `spacepress-app-<name>/sp/app/`, the compiler writes `schema.php`, `functions.php` (checked with `php -l` when host PHP is present), `openapi.json`, migration folders, content-hashed CSS/image/OG assets, and Interactivity API island bundles.

---

## Core Capabilities

- **Dual storage engine:** Pair WordPress-native storage (`collection()`, `extend("posts" | "pages" | "users")`, and `taxonomy()`) with custom relational SQL via `table()` (compound/unique indexes, soft deletes, revisions, forward-only `ops.json` + `migration.sql` folders, lossless `.column()` / `.alias()` renames).
- **Declarative access & identity:** Visitor-scoped `db.<kind>` vs trusted `db.system.<kind>`, ordered role checks, row-level filter predicates compiled into SQL/PHP, field-level `.access()` masks, and `spacepress-identity` (passkeys, MFA/TOTP, OAuth 2.0 / OIDC, organizations, bearer tokens).
- **Server functions, hooks, jobs & routes:** Validated `query()` and `mutation()` RPCs, transactional `.on()` lifecycle hooks, typed `wp.action()` / `wp.filter()` WordPress hooks, Action Scheduler `job()` and `cron()`, signed inbound/outbound webhooks, `route.ts` HTTP endpoints, compiled Node built-ins (`node:crypto`, `node:buffer`, `node:path`, `node:zlib`, etc.), `files()` private local/S3 buckets with signed URLs, typed `connectors`, and `abilities.call()`.
- **TSX pages, islands & static export:** File-based routing in `sp/app/` with per-route `./$types`, progressive zero-JS `<form action={...}>` + `useFormState()`, `"use client"` Interactivity API islands (`useState`, `useLive`, `useMutation`, `sharedState`), build-time Open Graph cards (`opengraph-image.tsx` or `defineConfig({ meta, style })`), and `output: "static"` + `spacepress export` (HTML, Markdown twins, `llms.txt`, `sitemap.xml`, `_redirects`, and `--subset-fonts`).
- **Two-way Markdown & Git sync:** Bind collections, taxonomies, tables, or products to `content/**/*.md` or `*.json` with stable UIDs, validated YAML front matter, and 3-way merges via `spacepress sync`.
- **Native WooCommerce & React Email:** Declare `store()`, `product()`, `productCategory()`, `productTag()`, and `order()` from `"spacepress/commerce"` (or scaffold with `spacepress add shop`) with optimistic cart hooks, plus `emails/*.tsx` templates rendered with `mail.render()` and sent with `mail.send()`.
- **Admin, Gutenberg & locked plugins:** Ships `spacepress-admin` at `/wp-admin/new/` alongside declarative `adminScreen()`, `adminWidget()`, and `adminDashboard()` from `"spacepress/admin"`; author Gutenberg blocks in TSX with [`@spacepress/blocks`](packages/blocks/README.md); lock WordPress plugin dependencies in `wp-plugins.lock.json` (`sealed: true`) and capability-audited TypeScript plugins (`definePlugin()`) in `plugins.lock.json`.
- **MCP & WordPress Abilities:** Publish schemas and actions as WordPress Abilities (served at runtime via `/wp-json/mcp/spacepress-<app>`), lock external site abilities with `spacepress abilities pull`, and run local `spacepress mcp` for coding agents.

---

## Let contributors write for review

Enable contributions on a WordPress collection in `sp/schema.ts`. This example gives Guides its own WordPress capability.

```ts
import { collection, f } from "spacepress";

export const guides = collection({
  title: f.text(),
  slug: f.slug({ source: "title" }).optional(),
  content: f.richText().optional(),
}, { contributors: true });
```

In Spacefast, open **Share**, enter the writer’s email and choose **Contributor**. The writer can view the live Space and submit changes to any collection with `contributors: true`. Manage or remove their role in Share.

On standalone WordPress, give a named Subscriber the `sp_contribute` capability to write for all collections that accept contributions. To limit a writer to Guides, give them only `sp_contribute_guides`. The suffix is the collection’s storage name. Use WordPress roles to group capabilities, including your own custom roles. For example, `wp cap add guide_writer sp_contribute_guides` grants access to an existing Guide Writer role. Other capabilities the account already holds still apply.

- **New guides.** Writers can save their own drafts and submit them for review. They can keep editing until an editor schedules or publishes the guide. API clients should send the reviewed `_rev` when publishing a draft.
- **Published guides.** Writers can suggest changes to the title and body of a readable, unprotected guide. With staged revisions enabled, each guide can have one open revision at a time. Other writers can’t open the suggestion. Its author can revise it until an editor edits or schedules it. The published guide stays unchanged during review.
- **Permissions.** This capability gives no access to other writers’ drafts, uploads, deletion, scheduling or publication. Editors can compare, accept or decline suggestions.

### Suggest a block edit from code

Use the writer’s identity for WordPress Abilities over REST or MCP. A trusted operator can test the same permissions with WP-CLI’s `--user` flag. Keep shell access and the privileged `wp spacepress staged` commands with administrators.

For an app named `handbook`, this example uses `jq` to read a published guide’s revision and suggest a replacement for its first block.

```bash
rev=$(wp --user=writer spacepress run handbook/guides-get --input='{"id":42}' | jq -er '.data._rev')
wp --user=writer spacepress run handbook/guides-stage-block \
  --input="$(jq -nc --arg rev "$rev" '{id:42,_rev:$rev,path:[0],block:"<!-- wp:paragraph --><p>Open Space settings.</p><!-- /wp:paragraph -->"}')"
```

For operators with Space write access, `sf run handbook/guides-stage-block --space my-space --input @edit.json` takes the same JSON object. The zero-based path counts named blocks, so `[1, 0]` selects the first child of the second block. For a follow-up edit, read `handbook/guides-staged-get` and use its `_rev`.

An editor reviews `handbook/guides-staged-compare` and sends its exact `_rev` with the guide ID to `handbook/guides-staged-promote`. Include `at` to schedule publication. If the guide changes after scheduling, publication stops for a fresh review. A worker from before proposal support also stops publication. After a rollback, reopen the suggestion on a compatible version and review it again before rescheduling. On `409 stale_revision`, read and compare again before retrying.

## CLI Reference

Build and local commands run directly in the `spacepress` binary; site commands forward to `wp spacepress <command>` against the local dev site by default, or against another target via `--site <dir | workspace | @alias>`.

| Command | Description |
|---|---|
| `spacepress dev` / `dev stop` / `dev status [--json]` | Start, stop, or inspect the local WordPress + SQLite dev server with watch rebuilds |
| `spacepress check [--json] [--frozen] [--fix]` | Type-check and validate schemas, handlers, pages, and locks without writing output |
| `spacepress generate [dir] [--quiet] [--frozen]` | Recreate local types, API references, client, OpenAPI and theme CSS |
| `spacepress build [--out dir] [--frozen]` | Emit `sp/_generated/` artifacts and `sp/dist/wp-content/` WordPress plugins |
| `spacepress export [--site url] [--subset-fonts]` | Render `output: "static"` apps to `sp/dist/static/` (HTML, `.md` twins, `llms.txt`, assets) |
| `spacepress add <db \| api-reference \| shop>` | Scaffold optional modules as source files you own |
| `spacepress sync [status \| resolve <uid>]` | Two-way 3-way-merge sync between local `content/` files and WordPress |
| `spacepress pull` / `styles pull` / `abilities pull` | Pull live runtime schema, Global Styles (`sp/theme.json`), or site abilities lock |
| `spacepress init [--github] [--check]` | Generate/update `AGENTS.md`, `.mcp.json`, skills, and optional GitHub sync workflow |
| `spacepress mcp [--allow-remote-read] [--allow-writes]` | Start the stdio MCP server with embedded version-matched docs and live checks |
| `spacepress doctor [--site url [--links]] [--json]` | Verify local artifacts or a live WordPress site and optionally crawl links and anchors |
| `spacepress plugin [--out file.zip]` | Package the upload-once `spacepress.zip` receiver plugin for `wp-admin` |
| `spacepress login <url>` / `logout <url>` / `push` | Authenticate via WordPress Application Passwords and deploy to a live WordPress site |
| `spacepress deploy <inspect \| publish \| init \| status \| backup \| restore>` | Run the offline PHP deployment adapter against a local workspace |
| `spacepress danger <plan \| status \| ...>` | Inspect or run explicit destructive schema/data cleanup (`spacepress/danger`) |
| `spacepress wp <args>` | Forward any WP-CLI command to the dev site or `--site` |
| `spacepress migrate` / `seed` / `jobs` / `staged` / `identity` / `schema` / `abilities` / `run` / `action` | Manage migrations, seeds, Action Scheduler jobs, staged versions, identity, and abilities |
| `spacepress find` / `insert` / `update` / `delete` / `git-dispatch` / `publish-due` | Query or mutate records, configure GitHub dispatch, and publish due scheduled items |

Run `spacepress help` or `spacepress help <command>` for full flags and usage.

---

## Deploying to WordPress

- **Deploy to an existing WordPress 7.1+ / PHP 8.2+ site** (Spacefast, Pressable / WordPress.com on WP Cloud, or self-hosted): run `spacepress plugin` to build `spacepress.zip`, upload and activate it once in `wp-admin`, then run `spacepress login <site-url>` and `spacepress push`.
- **Deploy built plugins directly:** run `spacepress build` and deploy `sp/dist/wp-content/plugins/` (and `sp/dist/wp-content/mu-plugins/` before activating WooCommerce when the app declares a `store()`) following `spacepress-manifest.json`, or use `spacepress deploy` for offline staging.
- **Static export & desktop shells:** set `output: "static"` and run `spacepress export` to ship static HTML or bundle screens into a desktop app (see [`examples/tauri-notes-with-signin`](examples/tauri-notes-with-signin/README.md)).

---

## Importing an Existing Project

This repository includes the standalone `spacepress-migrate` importer (`migrate/`):

```bash
cargo build --locked -p spacepress-migrate
./target/debug/spacepress-migrate --help
```

It imports Astro projects and static Astro `dist/` builds, Zero 0.8 apps and WordPress data, and schemas from EmDash, Payload, Sanity, and Zero. See [`migrate/README.md`](migrate/README.md) for commands and options.

---

## Packages & Examples

| Package | Path | Description |
|---|---|---|
| `spacepress` | [`packages/cli`](packages/cli/README.md) | npm CLI launcher (installs per-platform native Rust compiler binary) + TypeScript types |
| `create-spacepress` | [`packages/create-spacepress`](packages/create-spacepress/README.md) | Project scaffolder (`npm create spacepress@0.3.2 my-app`) |
| `@spacepress/client` | [`packages/client`](packages/client/README.md) | Typed fetch client and React hooks (`spacepress/client`, `spacepress/react`) |
| `@spacepress/astro` | [`packages/astro`](packages/astro/README.md) | Astro 7+ build-time and live content loaders, cache tags, and signed webhooks |
| `@spacepress/blocks` | [`packages/blocks`](packages/blocks/README.md) | Author Gutenberg block content and block themes in TSX |
| `@spacepress/docs` | [`packages/docs`](packages/docs/README.md) | Documentation site module (hierarchical `docs` collection, 3-column layout, search) |
| `@spacepress/frontend` | [`packages/frontend`](packages/frontend/README.md) | Vite 8 + Tailwind v4 route-level browser asset build; ships inside the compiler (`browser` in `spacepress.config.ts`), nothing to install |
| `@spacepress/todo` | [`packages/todo`](packages/todo/README.md) | Reusable GTD + PARA task and Kanban module for SpacePress apps |
| `spacepress-site` (`spacepress.dev`) | [`www`](www/README.md) | Official website, docs, and browser WASM playground, built as a SpacePress app |

Browse [`examples/`](examples/) for working apps, including [`examples/blog`](examples/blog), [`examples/full-site`](examples/full-site), [`examples/kitchen-sink`](examples/kitchen-sink), [`examples/todo`](examples/todo/README.md), [`examples/astro-garden`](examples/astro-garden), and [`examples/tauri-notes-with-signin`](examples/tauri-notes-with-signin/README.md).

---

## Documentation

All documentation lives in [`www/content/docs/`](www/content/docs/), is published at [spacepress.dev/docs](https://spacepress.dev/docs), and is embedded into `spacepress mcp`:

- **Getting Started:** [Installation & Setup](www/content/docs/getting-started/installation.md) · [Project Structure](www/content/docs/getting-started/project-structure.md)
- **Core:** [Schema & Storage](www/content/docs/core/schema-and-storage.md) · [Queries & Access](www/content/docs/core/queries-and-access.md) · [Queries, Mutations, Jobs, Hooks & Routes](www/content/docs/core/actions-jobs-routes.md) · [Pages, Layouts & Interactive Islands](www/content/docs/core/pages-and-islands.md)
- **Integrations:** [Markdown Sync](www/content/docs/integrations/markdown-sync.md) · [WooCommerce](www/content/docs/integrations/woocommerce.md) · [React Email](www/content/docs/integrations/react-email.md) · [Astro & Typed Clients](www/content/docs/integrations/astro-and-clients.md) · [Docs Package](www/content/docs/integrations/docs-package.md)
- **Operations:** [CLI & Deployment](www/content/docs/operations/cli-and-deploy.md) · [SpacePress Admin](www/content/docs/operations/admin.md) · [MCP & AI Agents](www/content/docs/operations/mcp-and-agents.md) · [Deploy on Spacefast](www/content/docs/operations/deploy-spacefast.md) · [Deploy on Pressable & WordPress.com](www/content/docs/operations/deploy-wp-cloud.md) · [Deploy Self-Hosted](www/content/docs/operations/deploy-self-hosted.md)
- **Reference:** [Tested Compiler Compatibility](www/content/docs/reference/language-support.md) · [Host Contract](www/content/docs/reference/host-contract.md)

---

## Building From Source

Requires Rust (`rust-toolchain` pins `1.100.1`) and Node.js 22+ (`.node-version` pins `22.23.4`). See [`CONTRIBUTING.md`](CONTRIBUTING.md) for PHP 8.2+ test suite prerequisites, compiler internals, and coding standards.

```bash
# Build the native CLI binary (embeds runtime/, skills/, and www/content/docs/ via build.rs)
cargo build --locked --release
./target/release/spacepress --help

# Build the browser WebAssembly compiler (src/wasm.rs)
cargo build --locked --lib --no-default-features --profile wasm --target wasm32-unknown-unknown
```

---

## Licensing

SpacePress is licensed by component — anything that runs inside WordPress is GPL-2.0-or-later, and everything else is MIT (see [`LICENSING.md`](LICENSING.md) for the complete path-by-path map and third-party notices):

- **MIT** ([`LICENSE`](LICENSE)): Rust compiler and CLI sources (`src/`, `crates/`), typed client (`runtime/client/`), type definitions (`types/`), npm packages (except bundled WordPress code in `@spacepress/blocks`), examples, documentation, and website.
- **GPL-2.0-or-later** ([`licenses/GPL-2.0-or-later.txt`](licenses/GPL-2.0-or-later.txt)): PHP runtime and WordPress plugins (`runtime/SpacePress/`, `runtime/identity/`, `runtime/admin/`, `runtime/wp-plugin/`, `runtime/spacepress-plugin/`), offline WordPress importer (`migrate/zero/wp/`), and every WordPress plugin emitted by `spacepress build` and `spacepress plugin`.
- **MIT AND GPL-2.0-or-later**: packaged Rust crate and platform compiler binaries (which embed the GPL runtime) and `@spacepress/blocks` (which bundles WordPress block packages).
