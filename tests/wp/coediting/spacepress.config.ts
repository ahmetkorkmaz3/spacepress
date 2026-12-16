import { collection, defineConfig, table, taxonomy, f } from "spacepress";

export const hiddenTags = taxonomy({});
export const articles = collection({ title: f.text(), labels: f.terms(hiddenTags) });

export const edits = table({
  documentId: f.integer(), title: f.text(), summary: f.text().optional(), actor: f.text(),
}, { access: { read: "admin", create: "admin", update: "admin", delete: false } });

export const documents = collection({
  title: f.text(), body: f.richText().optional(), summary: f.text().optional(),
}, { title: "title", content: "body" });

documents.on({
  async afterUpdate({ row, user, db }) {
    await db.edits.create({
      documentId: row.id, title: row.title, summary: row.summary,
      actor: user ? user.name : "anonymous",
    });
  },
});

export default defineConfig({ name: "coediting", plugins: {
  gutenberg: { version: "24.6.0", sha256: "07bacd144da5fc2a61430a390522c812f23bcd967310da2b1cae86cd35588b73" },
} });
