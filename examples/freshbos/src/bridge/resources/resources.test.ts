import { beforeEach, describe, expect, it, vi } from "vitest";
import { resources } from "../resources";
import { EMPTY_BUSINESS_PROFILE } from "../../shared/business";
import { reportData } from "../reports/data";
import { runReport } from "../reports/reports";
import type { Row } from "../store";

// Exercise the inputs produced by the React forms and the shapes the hooks
// receive. Native payment allocation is tested against WordPress separately.
const records = new Map<string, Row[]>();
vi.mock("../workspace", () => ({ workspace: async () => ({ profile: { timezone: "UTC" } }) }));
vi.mock("../store", () => ({
  list: async (name: string) => records.get(name) ?? [],
  save: async (name: string, id: string, row: Row, visibilityState: number) => {
    const rows = records.get(name) ?? [];
    const sourceId = id || String(rows.length + 1);
    const saved = structuredClone({ ...row, sourceId, visibilityState });
    records.set(name, [...rows.filter(r => r.sourceId !== sourceId), saved]);
    return saved;
  },
}));

function call(resource: string, method: string, id?: string, body = {}, action?: string, query = "") {
  return resources(resource, id, method, new URLSearchParams(query), body, action);
}

beforeEach(() => records.clear());

describe("Freshbos resource adapter", () => {
  it("preserves tax rates, monetary taxes and time references across status edits", async () => {
    const document = {
      currencyCode: "CAD",
      discount_value: "10",
      lines: [
        { qty: 2, unitCost: 50, taxName1: "GST", taxPercent1: 5, modernTimeEntries: ["42"] },
        { qty: 1, unitCost: 20, taxName1: "GST", taxPercent1: 5 },
      ],
    };
    await call("invoices", "POST", undefined, document);
    const saved = await call("invoices", "PUT", "1", { status: "sent" });
    expect(saved).toMatchObject({
      data: {
        amount: "113.40", taxTotal: "5.40", discountTotal: "12.00",
        lines: [{ taxAmount1: "4.50", modernTimeEntries: ["42"] }, { taxAmount1: "0.90" }],
        rawJson: { display_status: "sent", lines: [{ taxAmount1: "5" }, { taxAmount1: "5" }] },
      },
    });
  });

  it("clears the computed discount when the editor resets the percentage", async () => {
    await call("invoices", "POST", undefined, {
      currencyCode: "CAD", discount_value: "25", lines: [{ qty: 1, unitCost: 80 }],
    });
    await call("invoices", "PUT", "1", { discount_value: "0" });
    expect(await call("invoices", "PUT", "1", { status: "sent" })).toMatchObject({
      data: { amount: "80.00", discountTotal: "0.00" },
    });
  });

  it("converts a staff-accepted estimate with the source estimate ID for the native transaction", async () => {
    await call("estimates", "POST", undefined, { clientSourceId: "9", currencyCode: "USD", amount: "30" });
    await call("estimates", "POST", "1", { onBehalfOfClient: true, actorName: "Owner" }, "accept");
    const result = await call("estimates", "POST", "1", {}, "convert_to_invoice");
    expect(result).toMatchObject({ data: { estimateSourceId: "1", clientSourceId: "9", amount: "30.00", status: "draft" } });
    expect(await call("estimates", "GET", "1")).toMatchObject({
      data: { accepted: true, rawJson: { acceptedOnBehalfOfClient: { actorName: "Owner" } } },
    });
  });

  it("keeps tax-inclusive expense totals stable across category changes", async () => {
    await call("expenses", "POST", undefined, {
      vendor: "Stationer", currencyCode: "EUR", amount: "9.99", taxName1: "VAT", taxPercent1: "21", taxInclusive: false,
    });
    await call("expenses", "PUT", "1", { categorySourceId: "default-office-supplies" });
    expect(await call("expenses", "GET", "1", {}, "expenseDetail")).toMatchObject({
      data: {
        expense: {
          amount: "12.09", subtotalAmount: "9.99", category_name: "Office Supplies",
          rawJson: { taxAmount1: { amount: "2.10", code: "EUR" } },
        },
        taxes: [{ tax_name: "VAT", tax_amount: "2.10" }],
      },
    });
  });

  it("feeds the same tax-exclusive values into the accrual and cash reports", async () => {
    const date = "2026-03-01";
    await call("invoices", "POST", undefined, {
      currencyCode: "USD", createDate: date, status: "sent", discount_value: "10",
      lines: [{ qty: 1, unitCost: 100, taxName1: "Sales Tax", taxPercent1: 10 }],
    });
    await call("payments", "POST", undefined, {
      date, currencyCode: "USD", invoiceSourceId: "1", amount: "49.50",
    });
    await call("expenses", "POST", undefined, {
      date, currencyCode: "USD", amount: "11.00", taxName1: "Sales Tax", taxAmount1: 1,
    });
    const data = reportData(EMPTY_BUSINESS_PROFILE,
      [...records].flatMap(([kind, rows]) => rows.map((row): [string, Row] => [kind, row])),
    );
    const profit = (method: string) => runReport(data, "profit-loss", { method, start: date, end: date }).rows.at(-1)?.cells.at(-1);
    // Net invoice 90, half collected, expense 10 excluding recoverable tax.
    expect(profit("accrual")).toBe(80);
    expect(profit("cash")).toBe(35);
  });

  it("filters archived and deleted rows before paging", async () => {
    for (const organization of ["Anchor Books", "Birch Books", "City Books"]) {
      await call("clients", "POST", undefined, { organization });
    }
    await call("clients", "PUT", "1", { visibilityState: 2 });
    await call("clients", "DELETE", "2");
    const query = (search: string) => call("clients", "GET", undefined, {}, undefined, search);
    expect(await query("q=books&limit=1")).toMatchObject({ data: [{ sourceId: "3" }] });
    expect(await query("visibilityState=archived")).toMatchObject({ data: [{ sourceId: "1" }] });
    expect(await query("visibilityState=deleted")).toMatchObject({ data: [{ sourceId: "2" }] });
    expect(records.get("clients")).toHaveLength(3);
  });

  it("validates journal postings and derives both detail rows from one entry", async () => {
    const entry = {
      userEnteredDate: "2026-03-01",
      name: "Sale", currencyCode: "USD",
      lines: [{ accountSourceId: "default-1000", debit: 25 }, { accountSourceId: "default-4000", credit: 24 }],
    };
    await expect(call("manualJournalEntries", "POST", undefined, entry)).rejects.toThrow("balance");
    entry.lines[1].credit = 25;
    await call("manualJournalEntries", "POST", undefined, entry);
    expect(await call("journalEntryDetails", "GET")).toMatchObject({
      data: [{ debitAmount: "25.00", accountName: "Cash" }, { creditAmount: "25.00", accountName: "Sales" }],
    });
  });

  it("rejects malformed amounts and dates before writing", async () => {
    await expect(call("payments", "POST", undefined, { amount: "bad", date: "today" })).rejects.toThrow("Invalid input");
    expect(records.size).toBe(0);
  });
});
