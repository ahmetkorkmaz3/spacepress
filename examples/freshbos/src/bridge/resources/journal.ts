import { fromMinor, toMinor } from "../../shared/business";
import { chart } from "../chart";
import { list, type Row } from "../store";
import { fmt2, num, str } from "./document-math";

export async function accounts(): Promise<Array<Row & { subAccounts: Row[] }>> {
  const [accounts, subs] = await Promise.all([list("journalEntryAccounts"), list("journalEntrySubAccounts")]);
  return [...chart(), ...accounts].map(account => ({
    ...account,
    subAccounts: subs.filter(s => s.parentAccountSourceId === account.sourceId && !s.visibilityState),
  }));
}

export async function journalFields(row: Row) {
  const all = await accounts();
  const lines = (row.lines as Record<string, unknown>[]).map((l, i) => {
    const account = all.find(a => a.sourceId === l.accountSourceId);
    if (!account) throw new Error(`Line ${i + 1}: choose an account from the chart of accounts`);
    const sub = account.subAccounts.find(s => s.sourceId === l.subAccountSourceId);
    if (l.subAccountSourceId && !sub) throw new Error(`Line ${i + 1}: sub-account does not belong to the selected account`);
    const debit = fromMinor(toMinor(num(l.debit)));
    const credit = fromMinor(toMinor(num(l.credit)));
    if (debit < 0 || credit < 0 || (debit > 0 && credit > 0)) {
      throw new Error(`Line ${i + 1}: enter either a debit or a credit (positive amounts)`);
    }
    return {
      accountSourceId: account.sourceId,
      accountName: account.accountName,
      accountNumber: account.accountNumber,
      accountType: account.accountType,
      subAccountSourceId: sub?.sourceId ?? null,
      subAccountName: sub?.name ?? null,
      subAccountNumber: sub?.subAccountNumber ?? null,
      debit,
      credit,
      description: str(l.description ?? l.note) ?? row.description,
    };
  });
  const debit = lines.reduce((s, l) => s + toMinor(l.debit), 0);
  const credit = lines.reduce((s, l) => s + toMinor(l.credit), 0);
  if (!debit || debit !== credit) throw new Error("Manual journal entry must balance with debits equal to credits.");
  const amount = fmt2(fromMinor(debit));
  Object.assign(row, { lines, linesJson: lines, totalDebit: amount, totalCredit: amount, amount, issueDate: row.userEnteredDate });
}

// The journal and reports read the same balanced entry snapshot.
export function journalDetails(entries: Row[]): Row[] {
  return entries.filter(e => e.visibilityState !== 1).flatMap(entry =>
    entry.linesJson.map((line: Record<string, any>, i: number) => ({
      ...line,
      sourceId: `${entry.sourceId}:${i + 1}`,
      entryId: entry.sourceId,
      name: entry.name,
      detailType: "manual",
      userEnteredDate: entry.userEnteredDate,
      currencyCode: entry.currencyCode,
      debitAmount: fmt2(line.debit),
      creditAmount: fmt2(line.credit),
      rawJson: line,
    })),
  );
}
