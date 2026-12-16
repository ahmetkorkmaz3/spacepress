/** @jsxImportSource react */
import { QueryClientProvider } from "@tanstack/react-query";
import { createRootRoute } from "@tanstack/react-router";
import { StrictMode } from "react";
import { queryClient } from "../client/app/query-client";
import { NotFoundScreen, RouteErrorScreen } from "../client/components/route-status";
import { AppShell } from "../client/components/shell";
import { ToastProvider } from "../client/components/toast";

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: RouteErrorScreen,
  notFoundComponent: NotFoundScreen,
});

function RootComponent() {
  return (
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <ToastProvider>
          <AppShell />
        </ToastProvider>
      </QueryClientProvider>
    </StrictMode>
  );
}
