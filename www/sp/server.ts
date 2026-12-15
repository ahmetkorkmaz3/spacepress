import { mutation } from "spacepress";
import { HttpError } from "spacepress/server";

// Saves a playground edit and answers with its key; /play?s=<key> opens it. Only the files the
// visitor changed are stored, and at most 200 KB of them.
export const share = mutation({ access: "anyone" }, async ({ db }, { example, files }: { example: string; files: unknown }) => {
  if (example.length > 40) throw new HttpError(422, "invalid_input", "example must be at most 40 characters", "/example");
  const size = (JSON.stringify(files) ?? "").length;
  if (size > 200_000) throw new HttpError(413, "too_large", "That edit is too large to share: the limit is 200 KB.");
  const key = crypto.randomUUID().replaceAll("-", "").slice(0, 10);
  await db.system.shares.create({ key, example, files });
  return { key };
});
