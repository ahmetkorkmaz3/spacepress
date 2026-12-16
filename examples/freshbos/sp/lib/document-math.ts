// Adapted from wesbos/freshbos src/server/repositories/resources.ts (MIT).
import { fromMinor, toMinor } from "./money";

type Body = Record<string, unknown>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function str(value: unknown): string | null {
  if (value === undefined || value === null) return null;
  const s = String(value).trim();
  return s.length > 0 ? s : null;
}

export function num(value: unknown): number {
  if (isRecord(value) && "amount" in value) {
    const inner = Number(value.amount);
    return Number.isFinite(inner) ? inner : 0;
  }
  const n = typeof value === "string" ? Number(value) : (value as number);
  return Number.isFinite(n) ? n : 0;
}

export function round2(value: number): number {
  return Math.round((value + 2 ** -52) * 100) / 100;
}

export function fmt2(value: unknown): string {
  return round2(num(value)).toFixed(2);
}

export function moneyObj(amount: unknown, code: string) {
  return { amount: fmt2(amount), code };
}

type NormalizedLineItem = {
  position: number;
  lineType: string;
  name: string | null;
  description: string | null;
  qty: number;
  unitCost: number;
  lineSubtotal: number;
  taxName1: string | null;
  taxRate1: number;
  taxAmount1: number;
  taxName2: string | null;
  taxRate2: number;
  taxAmount2: number;
  compoundedTax: boolean;
  modernTimeEntries: string[];
  expenseSourceId: string | null;
  itemSourceId: string | null;
  taskSourceId: string | null;
};

export function computeDocumentLinesAndTotals(body: Body, fallbackAmount?: unknown) {
  const rawLines = Array.isArray(body.lines) ? (body.lines as Array<Record<string, unknown>>) : [];
  const discountRate = num(
    body.discountValue ?? body.discount_value ?? (isRecord(body.discount) ? body.discount.rate : 0),
  );

  const parsedLines = rawLines
    .map((l, idx) => {
      const qty = num(l.qty ?? l.quantity ?? 1);
      const unitCost = num(l.unitCost ?? l.unit_cost ?? l.unitCostAmount ?? l.rate ?? 0);
      const lineSubtotal = round2(qty * unitCost);
      const taxName1 = str(l.taxName1 ?? l.tax_name_1);
      // The editor sends the explicit percent (taxPercent1); FreshBooks-shaped lines carry it in taxAmount1.
      const taxRate1 = num(l.taxPercent1 ?? l.taxRate1 ?? l.tax_rate_1 ?? l.taxAmount1 ?? 0);
      const taxName2 = str(l.taxName2 ?? l.tax_name_2);
      const taxRate2 = num(l.taxPercent2 ?? l.taxRate2 ?? l.tax_rate_2 ?? l.taxAmount2 ?? 0);
      const compoundedTax = Boolean(l.compoundedTax ?? l.compounded_tax);
      const modernTimeEntries = Array.isArray(l.modernTimeEntries ?? l.modern_time_entries)
        ? ((l.modernTimeEntries ?? l.modern_time_entries) as unknown[]).map((x) =>
            isRecord(x) ? String(x.id ?? x.sourceId) : String(x),
          )
        : [];
      return {
        position: idx + 1,
        lineType: String(l.lineType ?? l.type ?? "0"),
        name: str(l.name),
        description: str(l.description),
        qty,
        unitCost,
        lineSubtotal,
        taxName1,
        taxRate1,
        taxName2,
        taxRate2,
        compoundedTax,
        modernTimeEntries,
        expenseSourceId: str(l.expenseSourceId ?? (l.expenseid && Number(l.expenseid) > 0 ? l.expenseid : null)),
        itemSourceId: str(l.itemSourceId ?? l.itemid),
        taskSourceId: str(l.taskSourceId ?? (l.taskno && Number(l.taskno) > 0 ? l.taskno : l.taskid)),
      };
    })
    .filter((l) => l.name || l.description || l.lineSubtotal !== 0 || l.unitCost !== 0);

  if (parsedLines.length === 0 && fallbackAmount !== undefined && num(fallbackAmount) > 0) {
    const amt = round2(num(fallbackAmount));
    parsedLines.push({
      position: 1,
      lineType: "0",
      name: str(body.description ?? body.name) ?? "Services",
      description: str(body.notes),
      qty: 1,
      unitCost: amt,
      lineSubtotal: amt,
      taxName1: null,
      taxRate1: 0,
      taxName2: null,
      taxRate2: 0,
      compoundedTax: false,
      modernTimeEntries: [],
      expenseSourceId: null,
      itemSourceId: null,
      taskSourceId: null,
    });
  }

  // Money is computed in integer minor units (cents). Rounding strategy:
  //  - each line subtotal (qty × unit cost) is rounded once to the cent;
  //  - the document discount is rounded once, then allocated across lines in whole
  //    cents (largest remainder) so the line taxable amounts add up exactly;
  //  - tax is calculated and rounded per line and per tax (half away from zero);
  //  - totals are exact sums of those rounded parts.
  const lineMinor = parsedLines.map((l) => toMinor(l.lineSubtotal));
  const subtotalMinor = lineMinor.reduce((a, b) => a + b, 0);
  const subtotal = fromMinor(subtotalMinor);
  const explicitDiscount =
    body.discountTotal !== undefined || body.discount_total !== undefined
      ? Math.abs(num(body.discountTotal ?? body.discount_total))
      : 0;
  const discountMinor = Math.min(
    Math.max(0, subtotalMinor),
    discountRate > 0 ? Math.round((subtotalMinor * discountRate) / 100) : toMinor(explicitDiscount),
  );
  const discountAmount = fromMinor(discountMinor);

  // Allocate the discount across lines proportionally, in whole cents.
  const lineDiscountMinor = lineMinor.map(() => 0);
  if (discountMinor > 0 && subtotalMinor > 0) {
    const exact = lineMinor.map((m) => (m * discountMinor) / subtotalMinor);
    const floors = exact.map((x) => Math.floor(x));
    let remaining = discountMinor - floors.reduce((a, b) => a + b, 0);
    const order = exact.map((x, i) => ({ i, r: x - Math.floor(x) })).sort((a, b) => b.r - a.r);
    for (const { i } of order) {
      if (remaining <= 0) break;
      floors[i] += 1;
      remaining -= 1;
    }
    floors.forEach((f, i) => (lineDiscountMinor[i] = f));
  }

  const roundTax = (baseMinor: number, rate: number) => {
    const v = (baseMinor * rate) / 100;
    return Math.sign(v) * Math.round(Math.abs(v));
  };
  let taxTotalMinor = 0;
  const lines: NormalizedLineItem[] = parsedLines.map((l, i) => {
    const taxableMinor = (lineMinor[i] ?? 0) - (lineDiscountMinor[i] ?? 0);
    const tax1Minor = roundTax(taxableMinor, l.taxRate1);
    const tax2Minor = roundTax(l.compoundedTax ? taxableMinor + tax1Minor : taxableMinor, l.taxRate2);
    taxTotalMinor += tax1Minor + tax2Minor;
    return {
      ...l,
      lineSubtotal: fromMinor(lineMinor[i] ?? 0),
      taxAmount1: fromMinor(tax1Minor),
      taxAmount2: fromMinor(tax2Minor),
    };
  });

  const taxTotal = fromMinor(taxTotalMinor);
  const totalAmount = fromMinor(Math.max(0, subtotalMinor - discountMinor + taxTotalMinor));

  return {
    lines,
    subtotal,
    discountRate,
    discountAmount,
    taxTotal,
    totalAmount,
  };
}
