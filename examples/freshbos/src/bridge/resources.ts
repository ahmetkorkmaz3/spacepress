import { defaultCurrency } from "../client/lib/format";
import { addMoney, todayISO } from "../shared/business";
import { loadFile } from "./files";
import { workspace } from "./workspace";
import { list, save, type Row } from "./store";
import { asInvoice, documentFields } from "./resources/documents";
import { fmt2, moneyObj, num } from "./resources/document-math";
import { asExpense, defaultCategories, expenseDetail, expenseFields } from "./resources/expenses";
import { filterResources } from "./resources/filters";
import { accounts, journalDetails, journalFields } from "./resources/journal";
import { validateResourceBody } from "./resources/validation";

type Fields = Record<string, any>;

export async function expenseCategories(): Promise<Row[]> {
  return [...defaultCategories(), ...await list("expenseCategories")]
    .sort((a, b) => a.category.localeCompare(b.category));
}

// Project totals and journal lines are projections of the owning records.
async function rowsFor(resource: string): Promise<Row[]> {
  switch (resource) {
    case "journalEntryAccounts": return accounts();
    case "journalEntryDetails": return journalDetails(await list("manualJournalEntries"));
    case "expenseCategories": return expenseCategories();
    case "serviceRates":
      return (await list("services")).map(r => ({ ...r, serviceSourceId: r.sourceId }));
    case "projects": {
      const [projects, time, invoices] = await Promise.all([list("projects"), list("timeEntries"), list("invoices")]);
      const seconds = new Map<string, number>();
      const billed = new Map<string, number>();
      for (const t of time) {
        if (t.projectSourceId && t.visibilityState !== 1) {
          seconds.set(t.projectSourceId, (seconds.get(t.projectSourceId) ?? 0) + num(t.duration));
        }
      }
      for (const i of invoices) {
        if (i.projectSourceId && i.visibilityState !== 1) {
          billed.set(i.projectSourceId, addMoney(billed.get(i.projectSourceId), i.amount));
        }
      }
      return projects.map(row => ({
        ...row,
        loggedDuration: seconds.get(row.sourceId) ?? 0,
        billedAmount: fmt2(billed.get(row.sourceId)),
      }));
    }
    default: return list(resource);
  }
}

async function find(resource: string, id: string) {
  const row = (await list(resource)).find(r => r.sourceId === id);
  if (!row) throw Object.assign(new Error("Not found"), { status: 404 });
  return row;
}

async function read(resource: string, id: string | undefined, params: URLSearchParams, action?: string) {
  let rows = await rowsFor(resource);
  if (id) {
    const data = rows.find(row => row.sourceId === id);
    if (!data) throw Object.assign(new Error("Not found"), { status: 404 });
    if (resource === "expenses") {
      if (data.receiptFileSourceId) await loadFile(data.receiptFileSourceId);
      if (action === "expenseDetail") return { data: expenseDetail(data, await expenseCategories()) };
    }
    return { data, raw: data.rawJson };
  }
  if (resource === "expenses") {
    const vendor = params.get("vendor")?.toLowerCase();
    const category = params.get("category");
    const receipt = params.get("receipt");
    rows = rows.filter(r =>
      (!vendor || r.vendor?.toLowerCase().includes(vendor)) &&
      (!category || category === r.categorySourceId) &&
      (!receipt || receipt === String(Boolean(r.hasReceipt)))
    ).map(asExpense);
  }
  return { data: filterResources(rows, params) };
}

async function write(resource: string, id: string, patch: Fields, previous?: Row): Promise<Row> {
  validateResourceBody(patch);
  const defaultDate = async () => todayISO((await workspace()).profile.timezone);
  const visibilityState = Number(patch.visibilityState ?? patch.vis_state ??
    (patch.active === false ? 2 : patch.active === true ? 0 : previous?.visibilityState ?? 0));
  const currencyCode = String(patch.currencyCode || patch.currency_code || previous?.currencyCode || defaultCurrency()).toUpperCase();
  const rawJson: Fields = { ...previous?.rawJson, ...patch, vis_state: visibilityState, currency_code: currencyCode };
  const row: Row = {
    ...previous, ...patch, sourceId: id, endpointId: resource, visibilityState, currencyCode, rawJson,
    createdAt: previous?.createdAt ?? new Date().toISOString(),
  };
  if (row.amount != null) row.amount = fmt2(row.amount);
  row.title = patch.title ?? patch.name ?? row.title ?? row.name;
  switch (resource) {
    case "clients":
    case "clientContacts":
      row.firstName = row.firstName ?? row.fname;
      row.lastName = row.lastName ?? row.lname;
      row.phone = row.phone ?? row.bus_phone;
      row.mobPhone = row.mob_phone ?? row.mobilePhone;
      row.pStreet = row.p_street;
      row.pStreet2 = row.p_street2;
      row.pCity = row.p_city;
      row.pProvince = row.p_province;
      row.pCountry = row.p_country;
      row.pCode = row.p_code;
      Object.assign(rawJson, { fname: row.firstName, lname: row.lastName, bus_phone: row.phone });
      break;
    case "invoices":
    case "estimates":
      documentFields(row, patch, row.createDate || await defaultDate());
      break;
    case "payments":
    case "billPayments":
      row.date ||= await defaultDate();
      row.fromCredit = Boolean(row.creditNoteSourceId);
      row.type ||= row.fromCredit ? "Credit" : "Check";
      row.note ??= row.notes;
      Object.assign(rawJson, {
        amount: moneyObj(row.amount, currencyCode),
        invoiceid: row.invoiceSourceId,
        clientid: row.clientSourceId,
        from_credit: row.fromCredit,
      });
      break;
    case "creditNotes":
    case "otherIncomes":
      row.date ||= row.issueDate || row.create_date || await defaultDate();
      row.issueDate = row.date;
      if (resource === "creditNotes" && row.lines?.length) documentFields(row, patch, row.date);
      break;
    case "expenseCategories":
      row.name = row.title = row.category = row.category || row.title;
      break;
    case "expenses":
      row.date ||= await defaultDate();
      expenseFields(row, await expenseCategories(), patch);
      break;
    case "items":
      row.unitCostAmount = row.amount = fmt2(patch.unit_cost ?? patch.unitCost ?? row.amount);
      row.unitCostCurrencyCode = currencyCode;
      row.quantity = row.qty ?? "1";
      row.tax1SourceId = row.tax1 || null;
      rawJson.unit_cost = moneyObj(row.amount, currencyCode);
      break;
    case "services":
      row.rate = row.amount = fmt2(patch.rate ?? row.amount);
      break;
    case "taxes":
      row.amount = row.rate = String(patch.amount ?? patch.rate ?? row.amount);
      rawJson.amount = row.amount;
      break;
    case "projects":
      row.projectType = patch.projectType ?? patch.project_type ?? row.projectType;
      row.rateAmount = fmt2(row.rate ?? row.rateAmount);
      row.fixedPriceAmount = fmt2(row.fixed_price ?? row.fixedPriceAmount);
      if (row.budget_hours != null) row.budget = Math.round(num(row.budget_hours) * 3600);
      row.internal = !row.clientSourceId;
      row.dueDate = row.due_date ?? row.dueDate;
      break;
    case "timeEntries":
      row.startedAt ||= row.date || new Date().toISOString();
      row.localStartedAt = row.startedAt.replace(/Z$/, "");
      row.issueDate = row.startedAt.slice(0, 10);
      row.startDate = row.startedAt;
      row.duration = Math.round(num(row.duration ?? num(row.hours) * 3600));
      row.title = row.note || "Time Entry";
      row.billable ??= true;
      row.status = row.billed ? "billed" : row.activeTimer ? "running" : "unbilled";
      break;
    case "bills":
      row.issueDate = row.issue_date || row.issueDate || await defaultDate();
      row.dueDate = row.due_date || row.dueDate || row.issueDate;
      row.sourceNumber = row.billNumber = row.bill_number || row.billNumber;
      row.vendorSourceId = "vendorSourceId" in row ? row.vendorSourceId : row.vendor;
      row.status ||= "unpaid";
      break;
    case "billVendors":
      row.name = row.organization = row.title || row.organization;
      break;
    case "manualJournalEntries":
      await journalFields(row);
      break;
    case "journalEntryAccounts":
      row.name = row.title = row.accountName;
      row.sourceNumber = row.accountNumber;
      row.type = row.accountType;
      break;
    case "recurringProfiles":
      row.createDate ||= await defaultDate();
      row.sourceNumber ??= row.profileNumber;
      row.nextDate = row.nextIssueDate ?? row.nextDate;
      break;
  }
  return save(resource, id, row, visibilityState);
}

async function documentAction(resource: string, row: Row, action: string, body: Fields) {
  if (resource === "invoices" && action === "apply_credit") {
    const credit = await find("creditNotes", body.creditNoteSourceId);
    const amount = Math.min(num(body.amount ?? row.outstanding), num(credit.remainingAmount), num(row.outstanding));
    if (amount <= 0) throw new Error("No remaining credit or invoice balance to apply");
    const payment = await write("payments", "", {
      invoiceSourceId: row.sourceId,
      clientSourceId: row.clientSourceId ?? credit.clientSourceId,
      creditNoteSourceId: credit.sourceId,
      type: "Credit",
      amount: fmt2(amount),
      currencyCode: row.currencyCode,
      note: `Applied Credit Note #${credit.creditNumber || credit.sourceId}`,
    });
    return { ok: true, data: await find("invoices", row.sourceId), payment };
  }
  if (resource === "estimates" && action === "convert_to_invoice") {
    const data = await write("invoices", "", asInvoice(row));
    return { ok: true, data, invoiceSourceId: data.sourceId };
  }
  if (action === "duplicate") {
    const data = await write(resource, "", { ...asInvoice(row), estimateSourceId: undefined });
    return { ok: true, data, sourceId: data.sourceId };
  }
  if (action === "mark_sent") {
    return { ok: true, data: await write(resource, row.sourceId, { status: "sent" }, row) };
  }
  if (resource === "estimates" && (action === "accept" || action === "decline")) {
    const accepted = action === "accept";
    const acceptedAt = new Date().toISOString();
    const patch = {
      accepted,
      status: accepted ? "accepted" : "declined",
      ...(accepted && body.onBehalfOfClient ? {
        acceptedBy: body.actorName, acceptedAt,
        acceptedOnBehalfOfClient: { actorName: body.actorName, acceptedAt },
      } : {}),
    };
    return { ok: true, data: await write(resource, row.sourceId, patch, row) };
  }
  throw new Error(`Unsupported action: ${action}`);
}

export async function resources(
  resource: string, id: string | undefined, method: string, params: URLSearchParams, body: Fields, action?: string,
): Promise<unknown> {
  if (method === "GET") return read(resource, id, params, action);
  if (method === "POST" && !id && !action) return { ok: true, data: await write(resource, "", body) };
  if (!id) throw new Error("Missing record ID");
  const row = await find(resource, id);
  if (action && method === "POST") return documentAction(resource, row, action, body);
  if (method === "DELETE") {
    await save(resource, id, row, 1);
    return { ok: true };
  }
  if (method !== "PUT" && method !== "PATCH") throw new Error("Invalid resource method");
  return { ok: true, data: await write(resource, id, body, row) };
}
