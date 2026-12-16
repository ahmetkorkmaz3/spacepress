import type { Row } from "../store";
import { computeDocumentLinesAndTotals, fmt2, moneyObj } from "./document-math";

type Fields = Record<string, any>;

/** Keep the FreshBooks raw line contract alongside the calculated accounting fields.
 * rawJson.lines[].taxAmount1 is a percentage. lines[].taxAmount1 is money. */
export function documentFields(row: Row, patch: Fields, today: string) {
  const { currencyCode } = row;
  const raw = row.rawJson;
  const rate = patch.discountValue ?? patch.discount_value ?? patch.discountPercent;
  const discount = patch.discountTotal ?? patch.discount_total;
  // Clearing a percentage in the editor must also clear the prior computed
  // discount amount. A status-only edit retains the original discount.
  const math = computeDocumentLinesAndTotals({
    ...raw,
    discountValue: rate ?? (discount == null ? raw.discountValue : 0),
    discountTotal: discount ?? (rate == null ? raw.discountTotal : 0),
  }, raw.amount);
  const lines = math.lines.map((l) => ({
    ...l,
    quantity: String(l.qty),
    unitCostAmount: fmt2(l.unitCost),
    amount: fmt2(l.lineSubtotal),
    taxAmount1: fmt2(l.taxAmount1),
    taxAmount2: fmt2(l.taxAmount2),
    currencyCode,
  }));
  const rawLines = math.lines.map((l) => ({
    lineid: l.position,
    type: Number(l.lineType) || 0,
    name: l.name ?? "",
    description: l.description ?? "",
    qty: String(l.qty),
    unit_cost: moneyObj(l.unitCost, currencyCode),
    amount: moneyObj(l.lineSubtotal, currencyCode),
    taxName1: l.taxName1,
    taxAmount1: String(l.taxRate1),
    taxName2: l.taxName2,
    taxAmount2: String(l.taxRate2),
    compounded_tax: l.compoundedTax,
    modern_time_entries: l.modernTimeEntries,
    expenseSourceId: l.expenseSourceId,
    itemSourceId: l.itemSourceId,
    taskSourceId: l.taskSourceId,
  }));
  const status = patch.status ?? patch.uiStatus ?? row.status ?? "draft";
  const displayStatus = patch.displayStatus ?? (status === "accepted" ? "sent" : status);
  const createDate = row.createDate || today;
  Object.assign(row, {
    lines,
    createDate,
    dueDate: row.dueDate || createDate,
    status,
    uiStatus: row.endpointId === "estimates" ? status : undefined,
    v3Status: status,
    displayStatus,
    subtotal: fmt2(math.subtotal),
    amount: fmt2(math.totalAmount),
    taxTotal: fmt2(math.taxTotal),
    discountValue: math.discountRate,
    discountTotal: fmt2(math.discountAmount),
  });
  Object.assign(raw, {
    lines: rawLines,
    create_date: createDate,
    project_id: row.projectSourceId,
    due_date: row.dueDate,
    display_status: displayStatus,
    ui_status: status,
    v3_status: status,
    amount: moneyObj(math.totalAmount, currencyCode),
    discountPercent: math.discountRate,
    discountValue: math.discountRate,
    discountAmount: math.discountAmount,
    discountTotal: math.discountAmount,
    discount_value: String(math.discountRate),
    discount_total: moneyObj(-math.discountAmount, currencyCode),
    po_number: row.poNumber,
  });
}

export function asInvoice(est: Row) {
  return {
    clientSourceId: est.clientSourceId,
    currencyCode: est.currencyCode,
    description: est.description,
    notes: est.notes,
    terms: est.terms,
    poNumber: est.poNumber,
    discountValue: est.discountValue,
    discountTotal: est.discountTotal,
    estimateSourceId: est.sourceId,
    presentation: est.presentationJson,
    lines: est.lines.map((l: Fields) => ({
      name: l.name,
      description: l.description,
      qty: l.quantity,
      unitCost: l.unitCostAmount,
      taxName1: l.taxName1,
      taxRate1: l.taxRate1,
      taxName2: l.taxName2,
      taxRate2: l.taxRate2,
      compoundedTax: l.compoundedTax,
    })),
  };
}
