import { fromMinor, toMinor } from "../../shared/business";
import type { Row } from "../store";
import { fmt2, moneyObj, num, round2, str } from "./document-math";

/** Generic starter categories for a fresh install (editable; nothing country- or business-specific). */
export const DEFAULT_EXPENSE_CATEGORIES: Array<{ category: string; isCogs?: boolean }> = [
  { category: "Advertising & Marketing" },
  { category: "Bank Fees" },
  { category: "Cost of Goods Sold", isCogs: true },
  { category: "Equipment" },
  { category: "Insurance" },
  { category: "Meals & Entertainment" },
  { category: "Office Supplies" },
  { category: "Professional Services" },
  { category: "Rent" },
  { category: "Software & Subscriptions" },
  { category: "Telephone & Internet" },
  { category: "Travel" },
  { category: "Utilities" },
];

export function defaultCategories(): Row[] {
  return DEFAULT_EXPENSE_CATEGORIES.map(({ category, isCogs }) => ({
    sourceId: "default-" + category.toLowerCase().replace(/[^a-z]+/g, "-"),
    category, isCogs: Boolean(isCogs), name: category, title: category, rawJson: { category, isCogs },
  }));
}

// Freshbos accepts both a tax-inclusive total (paper editor) and pre-tax entry
// (quick add). Persist the inclusive total so an unrelated edit never re-adds tax.
export function expenseFields(row: Row, categories: Row[], patch: Record<string, any>) {
  const category = categories.find(c => c.sourceId === row.categorySourceId);
  const enteredAmount = round2(num(row.amount));
  const taxInclusive = patch.taxInclusive !== false;
  const taxes = [1, 2].flatMap(slot => {
    const name = str(row[`taxName${slot}`]);
    const percent = str(row[`taxPercent${slot}`] ?? row[`taxRate${slot}`]);
    const rate = num(percent);
    const baseMinor = toMinor(enteredAmount);
    const computed = fromMinor(Math.round(taxInclusive ? (baseMinor * rate) / (100 + rate) : (baseMinor * rate) / 100));
    const amount = fmt2(row[`taxAmount${slot}`] ?? computed);
    row[`taxAmount${slot}`] = amount;
    if (!name && !num(amount)) return [];
    return [{ id: `tax-${slot}`, name: name ?? `Tax ${slot}`, percent, amount }];
  });
  const taxMinor = taxes.reduce((sum, t) => sum + toMinor(t.amount), 0);
  const total = toMinor(enteredAmount) + (taxInclusive ? 0 : taxMinor);
  const hasReceipt = Boolean(row.receiptFileSourceId || row.hasReceipt);
  Object.assign(row, {
    amount: fmt2(fromMinor(total)),
    subtotalAmount: fmt2(fromMinor(total - taxMinor)),
    taxInclusive: true,
    taxes,
    categoryName: category?.category ?? null,
    isCogs: Boolean(category?.isCogs),
    billable: Boolean(row.billable),
    hasReceipt,
    status: row.billable ? 1 : 0,
    notes: row.notes ?? row.description ?? "",
  });
  Object.assign(row.rawJson, {
    amount: moneyObj(row.amount, row.currencyCode),
    subtotalAmount: row.subtotalAmount,
    taxInclusive: true,
    taxes,
    taxAmount1: moneyObj(row.taxAmount1, row.currencyCode),
    taxAmount2: moneyObj(row.taxAmount2, row.currencyCode),
    categoryid: row.categorySourceId,
    category_name: row.categoryName,
    has_receipt: hasReceipt,
    // The bucket owns attachment URLs and issues fresh signed links at read time.
    receiptUrl: row.receiptFileSourceId ? null : row.receiptUrl,
  });
  row.receiptUrl = row.rawJson.receiptUrl;
}

export function asExpense(row: Row) {
  return {
    ...row,
    source_id: row.sourceId,
    currency_code: row.currencyCode,
    visibility_state: row.visibilityState,
    category_source_id: row.categorySourceId,
    category_name: row.categoryName,
    client_source_id: row.clientSourceId,
    project_source_id: row.projectSourceId,
    has_receipt: Number(row.hasReceipt),
    file_source_id: row.receiptFileSourceId,
    original_filename: row.receiptFilename,
    media_type: row.receiptMediaType,
    storage_status: row.receiptFileSourceId ? "stored" : null,
  };
}

export function expenseDetail(row: Row, categories: Row[]) {
  const expense = asExpense(row);
  return {
    expense,
    category: categories.find(c => c.sourceId === row.categorySourceId) ?? null,
    taxes: row.taxes.map((t: Record<string, string>) => ({
      tax_name: t.name, tax_amount: t.amount, tax_percent: t.percent, currency_code: row.currencyCode,
    })),
    attachments: expense.file_source_id ? [{
      file_source_id: expense.file_source_id,
      original_filename: expense.original_filename,
      file_media_type: expense.media_type,
    }] : [],
  };
}
