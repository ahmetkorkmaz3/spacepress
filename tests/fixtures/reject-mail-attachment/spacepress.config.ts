import { defineConfig, mutation } from "spacepress";
export const receipt = mutation({ access: "admin" }, async ({ mail }, i: { pdf: boolean }) => {
  return (await mail.send({
    to: "a@example.test", subject: "Receipt", text: "Attached",
    attachments: [i.pdf
      ? { filename: "receipt.pdf", contentType: "application/pdf", contentBase64: "YQ==" }
      : { filename: "receipt.pdf", path: "/receipt.pdf" }],
  })).id;
});

export default defineConfig({});
