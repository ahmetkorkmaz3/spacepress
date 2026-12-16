/** @jsxImportSource react */
"use client";

import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "../../src/router";
import "../../src/client/styles.css";

export const islandRuntime = "react";
const router = getRouter();

export function Freshbos() {
  return <RouterProvider router={router} />;
}
