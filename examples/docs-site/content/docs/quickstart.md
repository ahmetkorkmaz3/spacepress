---
uid: zr_f98ff51dc5635649d3aa
title: Quickstart
description: Add @spacepress/docs to a SpacePress app and publish a page.
order: 2
status: published
publishedAt: 2026-11-26T17:23:51.000Z
---
<Steps>
<Step title="Install the package">
Start in a SpacePress app with a home page at `sp/app/page.tsx`. The header links to `/`. For a docs-only site, the [example home page](https://github.com/spacefast/spacepress/blob/main/examples/docs-site/sp/app/page.tsx) redirects to the introduction.

Use Node.js 22.23.4 or later. If you already have the SpacePress repository, skip the clone and adjust the path to its docs package.

```sh
git clone --depth 1 https://github.com/spacefast/spacepress.git ../spacepress
npm install --install-links ../spacepress/packages/docs
```

Set `install-links=true` in the app's `.npmrc` and keep the checkout at the same relative path in CI.
</Step>

<Step title="Add the docs collection">
```ts title="sp/schema.ts"
import { createDocsCollection } from "@spacepress/docs/schema";

export const docs = createDocsCollection({ sync: "content/docs/**/*.md" });
```
</Step>

<Step title="Make the components blocks">
```tsx title="sp/components/docs.tsx"
export * from "@spacepress/docs/blocks";
```
</Step>

<Step title="Load the theme">
Add this import to the root layout for a docs site. If only the docs section uses the theme, put the import and `DocsShell` together in `sp/app/docs/layout.tsx` instead.

```tsx title="sp/app/layout.tsx"
import "@spacepress/docs/docs.css";
```
</Step>

<Step title="Render the pages">
```tsx title="sp/app/docs/[...path]/page.tsx"
import type { PageProps } from "./$types";
import { headings, notFound } from "spacepress/app";
import { DocPage } from "@spacepress/docs";

export default async function Doc({ db, params }: PageProps) {
  const item = await db.docs.get({ path: params.path });
  if (!item) notFound();
  const tree = await db.docs.nav(item);
  const { prev, next } = await db.docs.pager(item);
  const path = params.path.join("/");
  return (
    <DocPage
      item={{ title: item.title, description: item.description, content: item.content, updatedAt: item.updatedAt }}
      tree={tree}
      prev={prev}
      next={next}
      headings={headings(item)}
      markdown={`/docs/${path}.md`}
      site={{ title: "My docs" }}
    />
  );
}
```
</Step>

<Step title="Write and sync">
Add `content/docs/introduction.md`, then run `spacepress dev` and `spacepress sync`.
</Step>
</Steps>

<Callout type="tip" title="Wrap the site">
`DocsShell` in the layout that imports the theme adds the header with search, the GitHub link and the theme switch. See [Configuration](/docs/guides/configuration).
</Callout>
