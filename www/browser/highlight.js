import { File, FileDiff } from "@pierre/diffs";
import { WorkerPoolManager } from "@pierre/diffs/worker";

// Each pool has one theme. Create it only when a view actually needs it.
const pools = new Map();
const theme = { light: "pierre-light", dark: "pierre-dark" };
function pool(colors = theme) {
  if (!pools.has(colors)) {
    pools.set(colors, new WorkerPoolManager({
      poolSize: 1,
      totalASTLRUCacheSize: 12,
      workerFactory: () => new Worker(new URL(SP_HIGHLIGHT_WORKER, import.meta.url), {
        type: "module", name: "SpacePress syntax highlighting",
      }),
      // If the worker asset is unavailable, the library falls back to local rendering.
      onWorkerError: event => event.preventDefault(),
    }, { theme: colors, useTokenTransformer: true }));
  }
  return pools.get(colors);
}

export function fileView(options) {
  return new File(options, pool(options.theme));
}

export function diffView(options) {
  return new FileDiff(options, pool(options.theme));
}

// A key identifies one immutable input while the renderer and editor share its
// highlighted rows. Two examples can have different contents at the same path.
let sequence = 0;
export function mountEditor(view, editor, containerWrapper, name, contents, onReady) {
  view.render({ file: { name, contents, cacheKey: String(++sequence) }, containerWrapper });
  let disposed = false;
  let detach;
  function attach() {
    if (disposed) return;
    detach = editor.edit(view);
    onReady();
  }
  if (view.isReadyToEdit()) attach();
  else view.prepareForEditing().then(attach, error => {
    // Switching files can clean up the view while its worker is still running.
    if (!disposed) throw error;
  });
  return () => {
    disposed = true;
    detach?.();
  };
}
