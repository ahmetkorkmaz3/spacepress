// The synchronous WASM call and decoding its output both run off the UI thread.
import { Compiler } from "../lib/compiler.ts";

try {
  const compiler = await Compiler.load(fetch(new URL("compiler.wasm", import.meta.url)));
  self.onmessage = ({ data: { id, request } }) => {
    try {
      self.postMessage({ id, result: compiler.compile(request) });
    } catch (error) {
      self.postMessage({ id, error: error.message || String(error) });
    }
  };
  self.postMessage({ ready: true });
} catch (error) {
  self.postMessage({ error: error.message || String(error) });
}
