import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { routeTree } from "../routeTree.gen";
import { assertEmailAccepted } from "./components/kit/SendEmailModal";
import { invalidateResource } from "./lib/api";

describe("Freshbos on SpacePress", () => {
  it.each([
    ["/invoices/new", "/invoices/new", "invoices"],
    ["/invoices/42/edit", "/invoices/$invoiceId/edit", "invoices"],
    ["/view/invoice/share", "/view/invoice/$invoiceId", undefined],
    ["/view/estimate/share", "/view/estimate/$estimateId", undefined],
    ["/reports/profit-loss", "/reports/$reportId", "reports"],
  ])("matches a direct visit to %s", async (path, id, module) => {
    const history = createMemoryHistory({ initialEntries: [path] });
    const router = createRouter({ routeTree, history });
    await router.load();
    const page = router.state.matches.at(-1);
    expect(page?.routeId).toBe(id);
    expect(page?.staticData.module).toBe(module);
  });

  it("only acknowledges confirmed mail queue entries", () => {
    expect(() => assertEmailAccepted({ email: { status: "queued" } })).not.toThrow();
    expect(() => assertEmailAccepted({ email: { status: "failed" } })).toThrow();
    expect(() => assertEmailAccepted({ ok: true })).toThrow();
  });

  it("invalidates payment balances, affected lists and reports together", () => {
    const qc = new QueryClient();
    const keys = [
      ["resources", "payments", ""],
      ["resource", "invoices", "3"],
      ["resources", "creditNotes", ""],
      ["report", "payments-collected"],
      ["dashboard-pl", "2026", "USD", "cash"],
    ];
    for (const key of keys) qc.setQueryData(key, {});
    qc.setQueryData(["resources", "clients"], {});
    invalidateResource(qc, "payments");
    for (const key of keys) expect(qc.getQueryState(key)?.isInvalidated).toBe(true);
    expect(qc.getQueryState(["resources", "clients"])?.isInvalidated).toBe(false);
  });
});
