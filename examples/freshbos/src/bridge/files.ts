import type { PrivateFile } from "#sp/client";
import { client, pages } from "./store";

const links = new Map<string, string>();

export function fileUrl(id: string) {
  return links.get(id) ?? "";
}

function remember(file: Omit<PrivateFile, "bucket" | "ownerId">) {
  const sourceId = String(file.id);
  links.set(sourceId, file.url);
  return {
    id: file.id, sourceId, source_id: sourceId,
    originalFilename: file.filename, original_filename: file.filename,
    mediaType: file.mime, media_type: file.mime,
    byte_length: file.size, sha256: file.sha256,
    storage_status: "stored", downloaded_at: file.createdAt,
  };
}

export async function loadFile(id: string) {
  const file = await client.files.receipts.get(Number(id));
  remember(file);
  return file.url;
}

export async function allFiles() {
  const rows = await pages(offset => client.actions.uploads({ offset }));
  return rows.flatMap(({ file }) => file ? [remember(file)] : []);
}

export async function upload(body: FormData) {
  const file = body.get("file");
  if (!(file instanceof File)) throw new Error("Choose a file to upload.");
  const attachment = await client.files.receipts.upload(file);
  const saved = await client.actions.registerUpload({ attachment: attachment.id });
  return remember(saved.file);
}
