import { HttpError } from "spacepress/server";
import { fromMinor, toMinor } from "./money";

type Fields = Record<string, unknown>;
type Line = {
  modernTimeEntries?: string[];
  accountSourceId?: string;
  subAccountSourceId?: string;
  debit?: number;
  credit?: number;
};
export type Snapshot = {
  amount?: unknown;
  balance?: unknown;
  billSourceId?: unknown;
  billed?: unknown;
  clientSourceId?: unknown;
  creditNoteSourceId?: unknown;
  creditNumber?: unknown;
  currencyCode?: unknown;
  date?: unknown;
  datePaid?: unknown;
  displayStatus?: unknown;
  dueDate?: unknown;
  estimateNumber?: unknown;
  estimateSourceId?: string;
  id?: unknown;
  invoiceNumber?: unknown;
  invoiceSourceId?: unknown;
  netPaidAmount?: unknown;
  outstanding?: unknown;
  outstandingAmount?: unknown;
  paidAmount?: unknown;
  paymentStatus?: unknown;
  remainingAmount?: unknown;
  sourceId?: unknown;
  sourceNumber?: unknown;
  status?: unknown;
  updatedAt?: unknown;
  v3Status?: unknown;
  visibilityState?: unknown;
  rawJson: Fields;
  lines?: Line[];
  linesJson?: Line[];
  userEnteredDate?: string;
  totalDebit?: string;
  totalCredit?: string;
  uiStatus?: string;
  parentAccountSourceId?: string;
};

export function snapshot(payload: string): Snapshot {
  let row: Snapshot;
  try {
    row = JSON.parse(payload) as Snapshot;
  } catch {
    throw new HttpError(400, "invalid_record", "The record must be valid JSON.");
  }
  if (!row || typeof row !== "object" || Array.isArray(row)) {
    throw new HttpError(400, "invalid_record", "The record must be an object.");
  }
  if (!row.rawJson) row.rawJson = {};
  if (typeof row.rawJson !== "object" || Array.isArray(row.rawJson)) {
    throw new HttpError(400, "invalid_record", "The document snapshot must be an object.");
  }
  if (row.lines != null && !Array.isArray(row.lines)) {
    throw new HttpError(400, "invalid_record", "Document lines must be a list.");
  }
  for (const line of row.lines ?? []) {
    if (!line || typeof line !== "object" || Array.isArray(line) ||
        (line.modernTimeEntries != null && !Array.isArray(line.modernTimeEntries))) {
      throw new HttpError(400, "invalid_line", "Invalid document line or time entry list.");
    }
  }
  return row;
}

export function minorUnits(value: unknown): number {
  const text = String(value ?? "0");
  if (!/^-?[0-9]+(\.[0-9]+)?$/.test(text)) {
    throw new HttpError(400, "invalid_amount", "Enter an amount as a decimal number.");
  }
  const amount = toMinor(text);
  if (Math.abs(amount) > 9007199254740991 || !Number.isFinite(Number(text))) {
    throw new HttpError(400, "invalid_amount", "The amount exceeds the supported range.");
  }
  return amount;
}

export function formatMinor(minor: number): string {
  return fromMinor(minor).toFixed(2);
}

// Adapted from Freshbos recomputeInvoiceBalances and recomputeCreditNoteBalance.
// The original JSON snapshot and the UI's normalized fields travel together.
export function setBalance(
  row: Snapshot, resource: string, amount: number, paid: number, paymentDate: string,
) {
  const outstanding = Math.max(0, amount - paid);
  const code = String(row.currencyCode);
  const raw = row.rawJson;
  row.amount = formatMinor(amount);
  row.paidAmount = formatMinor(paid);
  raw.amount = { amount: row.amount, code };
  if (resource === "creditNotes") {
    if (paid > amount) throw new HttpError(409, "insufficient_credit", "The credit note has insufficient funds.");
    row.remainingAmount = formatMinor(outstanding);
    row.balance = row.remainingAmount;
    raw.paid = { amount: row.remainingAmount, code };
    return;
  }
  const paymentStatus = paid > 0 ? (outstanding === 0 ? "paid" : "partial") : "unpaid";
  row.paymentStatus = paymentStatus;
  row.outstanding = formatMinor(outstanding);
  raw.paid = { amount: row.paidAmount, code };
  raw.outstanding = { amount: row.outstanding, code };
  if (resource === "bills") {
    row.outstandingAmount = row.outstanding;
    row.balance = row.outstanding;
    row.status = paymentStatus;
    return;
  }
  const now = new Date().toISOString();
  const today = now.slice(0, 10);
  const overdue = Boolean(row.dueDate && String(row.dueDate) < today);
  const draft = paid === 0 && row.status === "draft";
  const display = draft ? "draft" : row.displayStatus === "viewed" || row.status === "viewed" ? "viewed" : "sent";
  const status = paymentStatus === "paid" ? "paid" : draft ? "draft" : overdue ? "overdue" :
    paid > 0 ? "partial" : display;
  row.netPaidAmount = row.paidAmount;
  row.status = status;
  row.uiStatus = status;
  row.v3Status = status;
  row.displayStatus = display;
  row.datePaid = status === "paid" ? paymentDate || row.datePaid || today : null;
  row.updatedAt = now;
  raw.net_paid_amount = raw.paid;
  raw.payment_status = paymentStatus;
  raw.ui_status = status;
  raw.v3_status = status;
  raw.display_status = display;
  raw.status = status === "paid" ? 4 : display === "viewed" ? 3 : draft ? 1 : 2;
  raw.date_paid = row.datePaid;
  raw.updated = now.replace("T", " ").slice(0, 19);
}
