import { defineConfig } from "spacepress";

export default defineConfig({
  name: "freshbos",
  meta: { title: "Freshbos", description: "Invoicing and accounting for small businesses" },
  retention: { deleted: "forever", revisions: "forever" },
  xmlrpc: false,
  pings: false,
});
