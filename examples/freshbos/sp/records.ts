import { f, mutation, query, table } from "spacepress";
import { db, HttpError } from "spacepress/server";
import { recordActivity } from "./activity";
import { computeDocumentLinesAndTotals } from "./lib/document-math";
import { DEFAULT_CHART_OF_ACCOUNTS } from "./lib/chart";
import { formatMinor, minorUnits, setBalance, snapshot, type Snapshot } from "./lib/balances";

// Keep Freshbos's source IDs and document snapshots. Index the relationships
// used for payment allocation independently of the original raw JSON.
export const records = table({
  resource: f.text().min(1).max(64),
  sourceId: f.text().max(64).default(""),
  visibilityState: f.integer().min(0).max(2),
  clientSourceId: f.text().max(64).optional(),
  invoiceSourceId: f.text().max(64).optional(),
  creditNoteSourceId: f.text().max(64).optional(),
  currencyCode: f.text().max(3).optional(),
  amountMinor: f.integer().default(0),
  paidMinor: f.integer().default(0),
  payload: f.text({ multiline: true }).max(1048576).searchable(false),
}, {
  label: "Freshbos records",
  agents: false,
  access: { read: "admin", create: "admin", update: "admin", delete: false },
  api: { list: false, get: false, create: false, update: false, delete: false },
}).index(["resource", "sourceId"], { unique: true })
  .index(["resource", "clientSourceId"])
  .index(["resource", "invoiceSourceId"])
  .index(["resource", "creditNoteSourceId"]);

export const listRecords = query(
  { access: "admin", agents: false, input: { resource: records.resource, offset: f.integer().min(0) } },
  async ({ db }, { resource, offset }) =>
    await db.records.list({ where: { resource }, orderBy: { id: "desc" }, limit: 100, offset }),
);

export const reportRecords = query(
  { access: "admin", agents: false, input: { offset: f.integer().min(0) } },
  async ({ db }, { offset }) =>
    await db.records.list({ orderBy: { id: "asc" }, limit: 100, offset }),
);

async function lockedRecord(resource: string, sourceId: string) {
  if (!/^[1-9][0-9]*$/.test(sourceId) || Number(sourceId) > 9007199254740991) {
    throw new HttpError(400, "invalid_id", "Invalid record ID.");
  }
  // An empty system patch obtains the current row under a write lock in the
  // mutation's transaction. Simultaneous payments cannot lose an allocation.
  const stored = await db.system.records.update(Number(sourceId), {});
  if (stored.resource !== resource || stored.sourceId !== sourceId) {
    throw new HttpError(404, "not_found", "Record not found.");
  }
  return stored;
}

async function applyPayment(resource: string, sourceId: string, payment: Snapshot, delta: number) {
  if (!sourceId) return;
  const record = await lockedRecord(resource, sourceId);
  if (record.visibilityState === 1) throw new HttpError(404, "not_found", "Document not found.");
  if (record.currencyCode !== payment.currencyCode) {
    throw new HttpError(409, "currency_mismatch", "Payment and document currencies must match.");
  }
  if (record.clientSourceId && payment.clientSourceId && record.clientSourceId !== String(payment.clientSourceId)) {
    throw new HttpError(409, "client_mismatch", "The document belongs to a different client.");
  }
  if (record.clientSourceId) payment.clientSourceId = record.clientSourceId;
  const paidMinor = record.paidMinor + delta;
  if (paidMinor < 0 || paidMinor > 9007199254740991) {
    throw new HttpError(409, "invalid_payment", "Invalid payment balance.");
  }
  if (resource === "invoices" && delta > 0 && paidMinor > record.amountMinor) {
    if (payment.creditNoteSourceId) throw new HttpError(409, "invalid_credit", "Credit exceeds invoice balance.");
    payment.rawJson.overpaid_amount = formatMinor(paidMinor - record.amountMinor);
  }
  const document = snapshot(record.payload);
  setBalance(document, resource, record.amountMinor, paidMinor, String(payment.date ?? ""));
  await db.records.update(record.id, { paidMinor, payload: JSON.stringify(document) });
}

async function allocate(resource: string, payment: Snapshot, delta: number) {
  if (resource === "billPayments") {
    await applyPayment("bills", String(payment.billSourceId ?? ""), payment, delta);
  } else {
    await applyPayment("invoices", String(payment.invoiceSourceId ?? ""), payment, delta);
    await applyPayment("creditNotes", String(payment.creditNoteSourceId ?? ""), payment, delta);
  }
}

async function billTimeEntries(row: Snapshot, sourceId: string) {
  for (const line of row.lines ?? []) {
    for (const id of line.modernTimeEntries ?? []) {
      const entry = await lockedRecord("timeEntries", String(id));
      const time = snapshot(entry.payload);
      if (entry.visibilityState === 1 || entry.invoiceSourceId || time.billed || time.rawJson.billed) {
        throw new HttpError(409, "time_unavailable", "This time entry was already billed or deleted.");
      }
      const fields = { billed: true, invoiceSourceId: sourceId, status: "billed" };
      const payload = JSON.stringify({ ...time, ...fields, rawJson: { ...time.rawJson, ...fields } });
      await db.records.update(entry.id, { invoiceSourceId: sourceId, payload });
    }
  }
}

async function markInvoiced(estimateId: string, invoiceId: string) {
  const record = await lockedRecord("estimates", estimateId);
  if (record.visibilityState !== 0) throw new HttpError(409, "unavailable", "This estimate is archived or deleted.");
  const estimate = snapshot(record.payload);
  if (estimate.uiStatus === "invoiced") throw new HttpError(409, "already_invoiced", "This estimate already has an invoice.");
  const links = [{ invoiceid: invoiceId, status: 1, vis_state: 0 }];
  const payload = JSON.stringify({
    ...estimate, status: "invoiced", uiStatus: "invoiced", v3Status: "invoiced", invoiced: true, invoiceIdsJson: links,
    rawJson: { ...estimate.rawJson, invoiced: true, ui_status: "invoiced", invoices: links },
  });
  await db.records.update(record.id, { payload });
}

// Validate the exact lines used by the journal, ledger and reports. The
// browser enriches them with names and numbers from the chart of accounts.
async function validateJournal(row: Snapshot) {
  if (!row.userEnteredDate || !/^\d{4}-\d{2}-\d{2}$/.test(row.userEnteredDate)) {
    throw new HttpError(400, "invalid_date", "Journal entry date is required (YYYY-MM-DD).");
  }
  let debits = 0;
  let credits = 0;
  for (const line of row.lines ?? []) {
    const debit = minorUnits(line.debit);
    const credit = minorUnits(line.credit);
    if (debit < 0 || credit < 0 || (debit > 0) === (credit > 0)) {
      throw new HttpError(400, "invalid_line", "Each line needs either a positive debit or a positive credit.");
    }
    const accountId = line.accountSourceId ?? "";
    if (!DEFAULT_CHART_OF_ACCOUNTS.some(account => `default-${account.number}` === accountId)) {
      const account = await db.records.get({ resource: "journalEntryAccounts", sourceId: accountId });
      if (!account || account.visibilityState !== 0) {
        throw new HttpError(400, "invalid_account", "Choose an account from the chart of accounts.");
      }
    }
    if (line.subAccountSourceId) {
      const sub = await db.records.get({ resource: "journalEntrySubAccounts", sourceId: line.subAccountSourceId });
      if (!sub || sub.visibilityState !== 0 || snapshot(sub.payload).parentAccountSourceId !== accountId) {
        throw new HttpError(400, "invalid_account", "Sub-account does not belong to the selected account.");
      }
    }
    debits += debit;
    credits += credit;
  }
  if (debits <= 0 || debits !== credits || debits > 9007199254740991) {
    throw new HttpError(400, "unbalanced", "Manual journal entry must balance with debits equal to credits.");
  }
  row.linesJson = row.lines;
  row.totalDebit = formatMinor(debits);
  row.totalCredit = formatMinor(credits);
  row.amount = row.totalDebit;
}

export const saveRecord = mutation(
  { access: "admin", agents: false, input: {
    resource: records.resource, sourceId: f.text().max(64), payload: records.payload, visibilityState: records.visibilityState,
  } },
  async ({ db, user }, { resource, sourceId, payload, visibilityState }) => {
    const row = snapshot(payload);
    if (resource === "appEvents") throw new HttpError(409, "immutable_history", "Activity is recorded automatically.");
    if (resource === "auditLogs") {
      if (sourceId || visibilityState !== 0) {
        throw new HttpError(409, "immutable_history", "Audit history is append-only.");
      }
      row.rawJson.actorUserId = user?.id;
      row.rawJson.actorName = user?.name;
      row.rawJson.createdAt = new Date().toISOString();
    }
    if (resource === "manualJournalEntries") await validateJournal(row);
    const previous = sourceId ? await lockedRecord(resource, sourceId) : null;
    const document = resource === "invoices" || resource === "creditNotes" || resource === "bills";
    const payment = resource === "payments" || resource === "billPayments";
    const currencyCode = row.currencyCode ? String(row.currencyCode).toUpperCase() : null;
    if ((currencyCode !== null && !/^[A-Z]{3}$/.test(currencyCode)) || (!currencyCode && (document || payment || resource === "manualJournalEntries"))) {
      throw new HttpError(400, "invalid_currency", "Use a three-letter currency code.");
    }
    const amountMinor = minorUnits(row.amount);
    if ((resource === "invoices" || resource === "estimates") && row.lines?.length) {
      const math = computeDocumentLinesAndTotals(row as Record<string, unknown>);
      if (minorUnits(math.totalAmount) !== amountMinor) {
        throw new HttpError(400, "invalid_totals", "The document total does not match the lines, discounts and tax.");
      }
    }
    const paidMinor = previous?.paidMinor ?? 0;
    row.currencyCode = currencyCode;
    row.visibilityState = visibilityState;
    row.rawJson.vis_state = visibilityState;
    if (resource === "timeEntries" && previous?.invoiceSourceId && previous?.invoiceSourceId !== row.invoiceSourceId) {
      throw new HttpError(409, "already_billed", "A billed time entry cannot be assigned to another invoice.");
    }
    if (document) {
      if (amountMinor < 0) throw new HttpError(400, "invalid_amount", "Document total cannot be negative.");
      if (paidMinor && (visibilityState === 1 || previous?.currencyCode !== currencyCode ||
        previous?.clientSourceId !== (row.clientSourceId ? String(row.clientSourceId) : null))) {
        throw new HttpError(409, "has_payments", "Remove payments before deleting or changing the currency or client.");
      }
      setBalance(row, resource, amountMinor, paidMinor, "");
    }
    if (payment) {
      if (amountMinor <= 0) throw new HttpError(400, "invalid_payment", "Payment amount must be greater than zero.");
      if (previous && previous.visibilityState !== 1) {
        await allocate(resource, snapshot(previous.payload), -previous.amountMinor);
      }
      if (visibilityState !== 1) await allocate(resource, row, amountMinor);
    }
    const fields = {
      resource, visibilityState, currencyCode, amountMinor,
      clientSourceId: row.clientSourceId ? String(row.clientSourceId) : null,
      invoiceSourceId: row.invoiceSourceId ? String(row.invoiceSourceId) : null,
      creditNoteSourceId: row.creditNoteSourceId ? String(row.creditNoteSourceId) : null,
    };
    if (previous && (resource === "invoices" || resource === "estimates")) {
      const share = await db.system.shares.get({ documentId: previous.id });
      if (share?.signedAt) {
        if (previous.visibilityState === visibilityState) {
          throw new HttpError(409, "already_signed", "Duplicate the signed estimate to edit it.");
        }
        // An archive or restore must preserve the terms the client signed.
        const signed = snapshot(previous.payload);
        signed.visibilityState = visibilityState;
        signed.rawJson.vis_state = visibilityState;
        await recordActivity("Visibility changed", `${resource} #${sourceId}`, user?.name ?? "Administrator");
        return await db.records.update(previous.id, { visibilityState, payload: JSON.stringify(signed) });
      }
      if (share && previous.clientSourceId !== fields.clientSourceId) {
        await db.system.shares.update(share.id, { token: crypto.randomUUID() });
      }
    }
    const record = previous ?? await db.records.create({ ...fields, payload });
    const key = String(record.id);
    row.id = record.id;
    row.sourceId = key;
    row.rawJson.id = record.id;
    if (!previous) {
      const number = key.padStart(7, "0");
      if (resource === "invoices") {
        row.invoiceNumber = row.invoiceNumber || number;
        row.rawJson.invoice_number = row.invoiceNumber;
        await billTimeEntries(row, key);
        if (row.estimateSourceId) await markInvoiced(row.estimateSourceId, key);
      } else if (resource === "estimates") {
        row.estimateNumber = row.estimateNumber || number;
        row.rawJson.estimate_number = row.estimateNumber;
      } else if (resource === "creditNotes") {
        row.creditNumber = row.creditNumber || number;
        row.sourceNumber = row.creditNumber;
        row.rawJson.credit_number = row.creditNumber;
      }
    }
    const event = !previous ? "Created" : visibilityState === previous.visibilityState ? "Updated" :
      visibilityState === 1 ? "Moved to trash" : visibilityState === 2 ? "Archived" : "Restored";
    await recordActivity(event, `${resource} #${key}`, user?.name ?? "Administrator");
    return await db.records.update(record.id, { ...fields, sourceId: key, payload: JSON.stringify(row) });
  },
);
