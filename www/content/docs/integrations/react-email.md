---
uid: zr_b8218b94d9e38e5891cc
title: React Email Templates
description: Render emails/*.tsx templates with mail.render() and deliver transactional email with mail.send().
order: 3
status: published
publishedAt: 2026-11-21T09:11:00.000Z
---
## Authoring templates in `emails/`

Save this template as `emails/invitation.tsx` at the project root. SpacePress compiles the `Html`, `Body`, `Text`, and `Button` components. The built-in checker supplies their types.

Run `npm run check` in the starter to check templates. For editor autocomplete, add the `react-email` entry next to `react` in `compilerOptions.paths` in `tsconfig.json`.

```json
{
  "react": ["./node_modules/spacepress/types/react-shim.d.ts"],
  "react-email": ["./node_modules/spacepress/types/react-email.d.ts"]
}
```

```tsx
import { Body, Button, Html, Text } from "react-email";

export default function Invitation({ name, url }: { name: string; url: string }) {
  return (
    <Html lang="en">
      <Body>
        <Text>Hello, {name}!</Text>
        <Button href={url}>Accept invitation</Button>
      </Body>
    </Html>
  );
}
```

## Transactional sending

Import the template in a [mutation](/docs/core/actions-jobs-routes#server-functions). The handler gets `mail` from its context. Use `mail.render` for the HTML and plain text versions, then queue them with `mail.send`.

```ts
// sp/server.ts
import { f, mutation } from "spacepress";
import Invitation from "../emails/invitation";

export const invite = mutation(
  { access: "editor", input: { name: f.text(), email: f.email(), url: f.url() } },
  async ({ mail }, { name, email, url }) => {
    const rendered = mail.render(Invitation, { name, url });
    const queued = await mail.send({ to: email, subject: "You're invited", html: rendered.html, text: rendered.text });
    return { id: queued.id };
  },
);
```

`mail.send()` queues the message in the current database transaction and hands it to the site's mail transport after commit, retrying a refusal. The returned ID identifies a queued message. If the transaction rolls back, SpacePress discards the message. Without a host transport, messages go through WordPress's `wp_mail()`.

## Attach files

Pass an array of `MailAttachment` objects to `mail.send`. For example, this message includes a text file containing “Hi”.

```ts
await mail.send({
  to: "reader@example.com",
  subject: "Welcome",
  text: "Your note is attached.",
  attachments: [
    { filename: "note.txt", contentType: "text/plain", contentBase64: "SGk=" },
  ],
});
```

SpacePress checks every attachment before queueing. A message can have up to 10 files. Each file can contain up to 1 MiB (1,024 × 1,024 bytes) after decoding. The sum of decoded file sizes must fit in 2 MiB.

- `filename` is a name without a path, up to 255 UTF-8 bytes. Start with a letter, number, or underscore. The rest can also include combining marks, spaces, periods, parentheses, plus signs, and hyphens. Avoid a trailing space or period.
- `contentType` is a MIME type such as `application/pdf`, without parameters or wildcards.
- `contentBase64` is nonempty standard base64 with padding where required. Omit data URL prefixes and line breaks.

The job stores the encoded content with the message. A host that handles [`sp_mail_transport`](/docs/reference/host-contract) receives the same attachment objects and must deliver the files with the message. WordPress delivery uses PHPMailer string attachments in memory. Plugins that bypass PHPMailer through `pre_wp_mail` need a host transport that handles attachments.
