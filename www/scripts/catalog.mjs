import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { join } from "node:path";

// The host caches JavaScript at the edge but revalidates JSON on every visit.
// Keep example sources as data, including object keys such as "__proto__".
export function writeCatalog(out, bytes) {
  const source = `export default JSON.parse(${JSON.stringify(bytes.toString("utf8"))});\n`;
  return writeHashedModule(out, "play-data", source);
}

export function writeHashedModule(out, name, source) {
  const hash = createHash("sha256").update(source).digest("hex").slice(0, 16);
  const filename = `${name}-${hash}.js`;
  writeFileSync(join(out, filename), source);
  return filename;
}
