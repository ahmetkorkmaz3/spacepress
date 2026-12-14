import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

// The host caches JavaScript at the edge but revalidates JSON on every visit.
// Keep example sources as data, including object keys such as "__proto__".
export function writeSplitCatalog(out, bytes) {
  const data = JSON.parse(bytes.toString("utf8"));
  const examples = {};
  for (const [name, example] of Object.entries(data.examples)) {
    const payload = JSON.stringify(example);
    const source = `export default JSON.parse(${JSON.stringify(payload)});\n`;
    const file = writeHashedModule(out, `play-data-${name}`, source);
    examples[name] = { title: example.title, file };
  }
  return { plugins: data.plugins, platform: data.platform, examples };
}

export function writeHashedModule(out, name, source) {
  const hash = createHash("sha256").update(source).digest("hex").slice(0, 16);
  const filename = `${name}-${hash}.js`;
  writeFileSync(join(out, filename), source);
  return filename;
}
