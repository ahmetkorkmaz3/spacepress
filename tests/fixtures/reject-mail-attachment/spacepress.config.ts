import { defineConfig, mutation } from "spacepress";
export const receipt = mutation({ access: "admin" }, async ({ mail }) => {
  return (await mail.send({ to: "a@example.test", subject: "Receipt", text: "Attached", attachments: [{ filename: "receipt.pdf", path: "/receipt.pdf" }] })).id;
});

export default defineConfig({});
