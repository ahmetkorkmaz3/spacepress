// The site's bundled browser script, loaded via metadata.scripts in layout.tsx.
import "./ui.js";
import "./journey.js";

try {
  const theme = localStorage.getItem("sd-theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {
  // The reference still follows the system setting when storage is blocked.
}

// Keep the editor and its grammars off reading pages. A router navigation can
// introduce the first widget without running this script again.
let loading;
let warning;
function loadWidgets() {
  loading ??= import(new URL(SP_INTERACTIVE, import.meta.url).href).then(() => {
    navigation.disconnect();
    nearby?.disconnect();
  }, () => {
    // A tab can outlive its asset revision. Reload only at the visitor's request.
    warning = document.createElement("p");
    warning.className = "sp-callout";
    warning.setAttribute("role", "alert");
    const reload = document.createElement("button");
    reload.textContent = "Reload page";
    reload.type = "button";
    reload.onclick = () => location.reload();
    warning.append("Interactive examples could not load. ", reload);
    showWarning();
  });
}

function showWarning() {
  if (!warning?.isConnected) document.querySelector(widgets)?.before(warning);
}

const nearby = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver((entries) => {
  if (entries.some((entry) => entry.isIntersecting && entry.target.isConnected)) loadWidgets();
});

const widgets = "sp-play, sp-sandbox, sp-live, sp-example, sp-diff, sp-tree, sp-code:not(.sp-cmd-code, sp-live sp-code), .sp-prose pre";
function watchWidget(widget) {
  if (warning) showWarning();
  // The Playground page starts open. The handbook embeds a closed example far below the fold.
  else if (!nearby || widget.matches("sp-play[data-open], sp-play[open]")) loadWidgets();
  else if (!loading) nearby.observe(widget);
}

const navigation = new MutationObserver((changes) => {
  for (const change of changes) {
    for (const node of change.addedNodes) {
      if (!(node instanceof Element)) continue;
      if (node.matches(widgets)) watchWidget(node);
      node.querySelectorAll(widgets).forEach(watchWidget);
    }
  }
});
navigation.observe(document.body, { childList: true, subtree: true });
document.querySelectorAll(widgets).forEach(watchWidget);
