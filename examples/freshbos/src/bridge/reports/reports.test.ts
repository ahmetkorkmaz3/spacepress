// Adapted from Freshbos's SQLite repository tests. The same transactions
// reach the report engine through the SpacePress snapshot projection.
import { describe, expect, it } from "vitest";
import { EMPTY_BUSINESS_PROFILE } from "../../shared/business";
import { reportData } from "./data";
import { runReport, type Report } from "./reports";

function cell(report: Report, label: string, idx = 0): number {
  const row = report.rows.find(r => r.label === label);
  if (!row) throw new Error(`Missing row ${label}`);
  return Number(row.cells[idx]);
}

const period = { start: "2024-01-01", end: "2024-12-31" };
function seed() {
  const base = { currencyCode: "EUR", rawJson: {} };
  return reportData({ ...EMPTY_BUSINESS_PROFILE, name: "Acme Inc.", currency: "EUR" }, [
    ["invoices", { ...base, sourceId: "i1", invoiceNumber: "0001", status: "sent", amount: "110.00", outstanding: "0", paidAmount: "110.00", createDate: "2023-03-01",
      lines: [{ amount: "100.00", taxName1: "VAT", taxAmount1: "10.00" }] }],
    ["payments", { ...base, sourceId: "p1", invoiceSourceId: "i1", amount: "110.00", date: "2023-03-10" }],
    ["invoices", { ...base, sourceId: "i2", invoiceNumber: "0002", status: "sent", amount: "200.00", outstanding: "200.00", paidAmount: "0", createDate: "2024-02-01" }],
    ["expenses", { ...base, sourceId: "e1", vendor: "Paper Co", amount: "55.00", date: "2024-02-05",
      taxes: [{ name: "VAT", amount: "5.00" }] }],
    ["expenses", { ...base, sourceId: "e2", amount: "42.00", date: "2024-02-05", visibilityState: 1 }],
  ]);
}

describe("reports", () => {
  it("uses the business currency and excludes deleted expenses", () => {
    const report = runReport(seed(), "profit-loss", period);
    expect(report.companyName).toBe("Acme Inc.");
    expect(report.currency).toBe("EUR");
    expect(cell(report, "Total Expenses", 12)).toBe(50);
  });

  it("carries income into retained earnings and balances the books", () => {
    const bs = runReport(seed(), "balance-sheet", period);
    // Cash 110 (prior year) - 55 expense + 200 receivable.
    expect(cell(bs, "Total Assets")).toBe(255);
    expect(cell(bs, "Total Liabilities") + cell(bs, "Total Equity")).toBe(255);
    expect(bs.rows.some(r => r.label.startsWith("Retained Earnings"))).toBe(true);
  });

  it("trial balance debits equal credits as of the period end", () => {
    const tb = runReport(seed(), "trial-balance", period);
    const total = tb.rows.at(-1)!;
    expect(Number(total.cells[1])).toBeGreaterThan(0);
    expect(Number(total.cells[1])).toBeCloseTo(Number(total.cells[2]), 2);
  });
});
