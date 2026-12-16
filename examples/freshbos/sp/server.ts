import { f, files, mutation, query, table } from "spacepress";
import { HttpError } from "spacepress/server";
import { get_userdata } from "spacepress/server/wp";

export const preferences = table({
  section: f.text().max(40).unique(),
  payload: f.text({ multiline: true }).max(65536).searchable(false),
}, {
  agents: false,
  access: { read: "admin", create: "admin", update: "admin", delete: false },
  api: { list: false, get: false, create: false, update: false, delete: false },
});

export const workspace = query({ access: "admin", agents: false }, async ({ db, user }) => {
  if (!user) throw new HttpError(401, "signed_out", "Sign in to WordPress.");
  const account = get_userdata(user.id);
  if (!account) throw new HttpError(401, "signed_out", "Sign in to WordPress.");
  const sections = await db.preferences.list({ limit: 20 });
  return {
    user: {
      id: user.id, name: user.name, email: account.user_email,
      firstName: account.first_name, lastName: account.last_name, username: account.user_login,
    },
    sections,
  };
});

export const saveSection = mutation({
  access: "admin", agents: false,
  input: {
    section: f.select(["business", "finance", "brand", "notifications", "expenseDuplicates"]),
    payload: preferences.payload,
    setup: f.boolean().default(false),
  },
}, async ({ db }, { section, payload, setup }) => {
  const values = JSON.parse(payload) as { name?: string };
  if (section === "business" && !String(values.name ?? "").trim()) {
    throw new HttpError(422, "missing_name", "Enter a business name.");
  }
  const current = await db.preferences.get({ section });
  if (current && setup) throw new HttpError(409, "already_setup", "The business already exists.");
  if (current) return await db.preferences.update(current.id, { payload });
  return await db.preferences.create({ section, payload });
});

export const receipts = files({
  accept: ["image/jpeg", "image/png", "image/gif", "image/webp", "application/pdf"],
  maxBytes: 26214400,
  access: { create: "admin", read: "admin" },
});

export const documents = table({
  attachment: f.file(receipts),
  uploaded: f.text().max(32),
}, {
  agents: false,
  access: { read: "admin", create: "admin", update: false, delete: false },
  api: { list: false, get: false, create: false, update: false, delete: false },
});

export const registerUpload = mutation({
  access: "admin", agents: false, input: { attachment: documents.attachment },
}, async ({ db, files }, { attachment }) => {
  const file = await files.receipts.get(attachment);
  if (!file) throw new HttpError(404, "missing_file", "Upload not found.");
  const uploaded = new Date().toISOString();
  await db.documents.create({ attachment, uploaded });
  return { file, uploaded };
});

export const uploads = query({
  access: "admin", agents: false, input: { offset: f.integer().min(0) },
}, async ({ db, files }, { offset }) => {
  const rows = await db.documents.list({ orderBy: { id: "desc" }, limit: 100, offset });
  const result: { file: { id: number; filename: string; mime: string; size: number; sha256: string | null; createdAt: string; url: string } | null; uploaded: string }[] = [];
  for (const row of rows) {
    const file = await files.receipts.get(row.attachment);
    result.push({ file, uploaded: row.uploaded });
  }
  return result;
});
