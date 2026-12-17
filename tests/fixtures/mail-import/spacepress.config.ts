import { defineConfig, mutation } from "spacepress";
import type { MailAttachment } from "spacepress/server";
import Welcome from "./emails/welcome";
export const a = mutation({ access: "anyone" }, async ({ mail }, i: { to: string }) => { return (await mail.send({ to: [i.to, { email: "b@example.test", name: "B" }], subject: "s", html: "<p>h</p>" })).id; });
export const welcome = mutation({ access: "anyone" }, async ({ mail }, i: { to: string; name: string }) => { const { html, text } = mail.render(Welcome, { name: i.name, kind: "welcome" }); return (await mail.send({ to: i.to, subject: "Welcome", html, text })).id; });

export const receipt = mutation({ access: "admin" }, async ({ mail }, i: { content: string }) => {
  const attachments: MailAttachment[] = [{ filename: "receipt.pdf", contentBase64: i.content, contentType: "application/pdf" }];
  return (await mail.send({ to: "a@example.test", subject: "Receipt", text: "Attached", attachments })).id;
});

export const choice = mutation({ access: "admin" }, async ({ mail }, i: { pdf: boolean }) => {
  const to = "a@example.test";
  await mail.send({ to, subject: "Plain", text: "No file", attachments: [] });
  return (await mail.send({
    to, subject: "Receipt", text: "Attached",
    attachments: [i.pdf
      ? { filename: "receipt.pdf", contentType: "application/pdf", contentBase64: "YQ==" }
      : { filename: "receipt.txt", contentType: "text/plain", contentBase64: "Yg==" }],
  })).id;
});

export default defineConfig({});
