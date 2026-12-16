// Document totals (invoices, estimates, proposals, credit notes) computed in integer minor units.
// Discounts are applied before tax, each line is rounded to the cent, and each tax is rounded per line.
import { fromMinor, toMinor } from "../../../shared/business";
import { computeDocumentLinesAndTotals } from "../../../bridge/resources/document-math";

export type TotalsLine = {
  rate: number | string;
  qty: number | string;
  taxName1?: string | null;
  taxPercent1?: number | null;
  taxName2?: string | null;
  taxPercent2?: number | null;
};

export type TaxTotal = {
  name: string;
  percent: number;
  /** Registration number from the configured tax record, when known. */
  registrationNumber?: string;
  amount: number;
};

export type DocumentTotals = {
  lineTotals: number[];
  subtotal: number;
  discountAmount: number;
  taxes: TaxTotal[];
  taxTotal: number;
  total: number;
};

function n(v: unknown): number {
  const x = typeof v === "string" ? Number(v) : (v as number);
  return Number.isFinite(x) ? x : 0;
}

export function computeDocumentTotals(
  lines: TotalsLine[],
  opts: {
    discountPercent?: number | null;
    /** Absolute discount; wins over discountPercent when given. */
    discountAmount?: number | null;
    /** Registration numbers by tax name, from the user's tax records. */
    taxNumbers?: Record<string, string | undefined>;
  } = {},
): DocumentTotals {
  // Keep an entry for empty editor rows while sharing the server's allocation
  // of discount cents and its per-line tax rounding.
  const totals = computeDocumentLinesAndTotals({
    lines: lines.map((line, index) => ({
      name: String(index), qty: n(line.qty), unitCost: n(line.rate),
      taxName1: line.taxName1, taxPercent1: line.taxName1 ? n(line.taxPercent1) : 0,
      taxName2: line.taxName2, taxPercent2: line.taxName2 ? n(line.taxPercent2) : 0,
    })),
    discountValue: n(opts.discountAmount) > 0 ? 0 : n(opts.discountPercent),
    discountTotal: Math.max(0, n(opts.discountAmount)),
  });
  const taxMap = new Map<string, TaxTotal>();
  for (const line of totals.lines) {
    for (const slot of [1, 2] as const) {
      const name = line[`taxName${slot}`];
      const percent = line[`taxRate${slot}`];
      if (!name || !percent) continue;
      const key = `${name}:${percent}`;
      const tax = taxMap.get(key) ?? { name, percent, registrationNumber: opts.taxNumbers?.[name], amount: 0 };
      tax.amount = fromMinor(toMinor(tax.amount) + toMinor(line[`taxAmount${slot}`]));
      taxMap.set(key, tax);
    }
  }
  return {
    lineTotals: totals.lines.map(line => line.lineSubtotal),
    subtotal: totals.subtotal,
    discountAmount: totals.discountAmount,
    taxes: Array.from(taxMap.values()),
    taxTotal: totals.taxTotal,
    total: totals.totalAmount,
  };
}
