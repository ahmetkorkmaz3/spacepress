import { Generator, getConfig } from "@tanstack/router-generator";
import { routeConfig } from "../src/routes/route-config";

const config = getConfig({
  virtualRouteConfig: routeConfig,
  routesDirectory: "./src/routes",
  generatedRouteTree: "./src/routeTree.gen.ts",
  quoteStyle: "double",
});
await new Generator({ config, root: process.cwd() }).run();
