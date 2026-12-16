import type { BusinessProfile } from "../../shared/business";
import { chart } from "../chart";
import { defaultCategories } from "../resources/expenses";
import { journalDetails } from "../resources/journal";
import { client, pages, unpack, type Row } from "../store";
import { workspace } from "../workspace";

export type ReportData = { profile: BusinessProfile; rows: (name: string) => Row[] };

// Freshbos stores lines twice in SQLite. Expand them from their parent
// documents here so reports always use the snapshot the editor displays.
export function reportData(profile: BusinessProfile, records: [string, Row][]): ReportData {
  const groups = new Map<string, Row[]>();
  function rows(name: string) {
    if (!groups.has(name)) groups.set(name, []);
    return groups.get(name)!;
  }
  rows("journalEntryAccounts").push(...chart());
  rows("expenseCategories").push(...defaultCategories());
  rows("businessSettings").push({
    sourceId: "1", companyName: profile.name, baseCurrency: profile.currency,
    taxNumber: profile.taxNumber, rawJson: { ...profile },
  });
  const children: Record<string, [string, string]> = {
    invoices: ["invoiceLines", "invoiceSourceId"],
    bills: ["billLines", "billSourceId"],
    creditNotes: ["creditNoteLines", "creditNoteSourceId"],
  };
  for (const [resource, row] of records) {
    if (row.visibilityState === 1) continue;
    rows(resource).push(row);
    if (Object.hasOwn(children, resource)) {
      const [table, parent] = children[resource];
      for (const [index, line] of (row.lines ?? []).entries()) {
        rows(table).push({ ...line, sourceId: `${row.sourceId}:${index}`, [parent]: row.sourceId, currencyCode: row.currencyCode });
      }
    }
    if (resource === "services") rows("serviceRates").push({ ...row, serviceSourceId: row.sourceId });
    if (resource === "expenses") {
      for (const tax of row.taxes ?? []) {
        rows("expenseTaxes").push({
          sourceId: `${row.sourceId}:${tax.id}`, expenseSourceId: row.sourceId,
          taxName: tax.name, taxAmount: tax.amount, taxPercent: tax.percent,
          currencyCode: row.currencyCode, rawJson: tax,
        });
      }
    }
  }
  rows("journalEntryDetails").push(...journalDetails(rows("manualJournalEntries")));
  return { rows, profile };
}

async function readReports() {
  const [records, { profile, settings, session }] = await Promise.all([
    pages(offset => client.actions.reportRecords({ offset })), workspace(),
  ]);
  const data = reportData(profile, records.map(record => [record.resource, unpack(record)]));
  const business = data.rows("businessSettings")[0];
  business.fiscalYearEnd = settings.finance?.fiscalYearEnd;
  business.rawJson = { ...business.rawJson, ...settings.finance };
  data.rows("users").push({ ...session.user, rawJson: {} });
  return data;
}

let pending: Promise<ReportData> | undefined;
export async function reportSnapshot(report: string) {
  const data = await (pending ??= readReports().finally(() => { pending = undefined; }));
  if (report !== "audit-log") return data;
  const events = (await client.actions.recentActivity({})).map(row => ({
    sourceId: String(row.id), receivedAt: row.createdAt, type: row.event,
    source: row.entity, payloadJson: { actor: row.actor }, rawJson: {},
  }));
  return { profile: data.profile, rows: (name: string) => name === "appEvents" ? events : data.rows(name) };
}
