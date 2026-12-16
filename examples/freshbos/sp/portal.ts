import { f, mutation, query, table } from "spacepress";
import { db, HttpError } from "spacepress/server";
import { recordActivity } from "./activity";
import { home_url } from "spacepress/server/wp";

export const shares = table({
  token: f.text().max(64).unique().searchable(false),
  documentId: f.integer().unique(),
  signer: f.text().max(160).optional(),
  signedAt: f.text().max(32).optional(),
}, {
  agents: false,
  access: { read: false, create: false, update: false, delete: false },
  api: { list: false, get: false, create: false, update: false, delete: false },
});

const documentInput = {
  resource: f.select(["invoices", "estimates"]),
  sourceId: f.text().min(1).max(64),
};

async function linkFor(resource: string, sourceId: string): Promise<string> {
  const found = await db.records.get({ resource, sourceId });
  const row = found ? await db.system.records.update(found.id, {}) : null;
  if (!row || row.visibilityState !== 0) throw new HttpError(404, "missing_document", "Document not found.");
  const existing = await db.system.shares.get({ documentId: row.id });
  const share = existing ?? await db.system.shares.create({ token: crypto.randomUUID(), documentId: row.id });
  const kind = resource === "invoices" ? "invoice" : "estimate";
  return home_url(`/view/${kind}/${share.token}`);
}

export const shareDocument = mutation({ access: "admin", agents: false, input: documentInput },
  async (_ctx, { resource, sourceId }) => ({ url: await linkFor(resource, sourceId) }),
);

export const emailDocument = mutation({
  access: "admin", agents: false,
  input: { ...documentInput, to: f.email(), subject: f.text().min(1).max(200), message: f.text({ multiline: true }).max(20000) },
}, async ({ mail, user }, { resource, sourceId, to, subject, message }) => {
  const url = await linkFor(resource, sourceId);
  const queued = await mail.send({ to, subject, text: `${message}\n\n${url}` });
  const row = await db.records.get({ resource, sourceId });
  if (row) {
    const doc = JSON.parse(row.payload) as DocumentData;
    if ((doc.uiStatus ?? doc.status) === "draft") {
      const changed = { ...doc, status: "queued", uiStatus: "queued", rawJson: { ...doc.rawJson, ui_status: "queued" } };
      await db.records.update(row.id, { payload: JSON.stringify(changed) });
    }
  }
  await recordActivity("Email queued", `${resource} #${sourceId}`, user?.name ?? "Administrator");
  return { id: queued.id, status: "queued" };
});

type Line = {
  name?: string; description?: string; quantity?: number; unitCostAmount?: number;
  amount?: number; taxName1?: string; taxRate1?: number; taxName2?: string; taxRate2?: number;
};
type DocumentData = {
  depositPercent?: number; depositAmount?: number; documentType?: string;
  proposalSections?: { id?: string; title?: string; type?: string; content?: string }[];
  invoiceNumber?: string; estimateNumber?: string; createDate?: string; dueDate?: string;
  amount?: string; paidAmount?: string; outstanding?: string; discountTotal?: string;
  currencyCode?: string; status?: string; uiStatus?: string; notes?: string; terms?: string;
  poNumber?: string; lines?: Line[]; rawJson?: { notes?: string; terms?: string; po_number?: string };
};
type Address = {
  organization?: string; firstName?: string; lastName?: string; pStreet?: string;
  pStreet2?: string; pCity?: string; pProvince?: string; pCode?: string; pCountry?: string;
};
type Business = {
  name?: string; address1?: string; address2?: string; city?: string; country?: string;
  province?: string; postalCode?: string; email?: string; businessPhone?: string; phone?: string;
  locale?: string; timezone?: string; taxNumber?: string;
};

const portalInput = { token: f.text().min(36).max(36) };

async function lookup(token: string) {
  const share = await db.system.shares.get({ token });
  if (!share) throw new HttpError(404, "invalid_link", "Document unavailable.");
  const row = await db.system.records.get(share.documentId);
  if (!row || row.visibilityState !== 0 || (row.resource !== "invoices" && row.resource !== "estimates")) {
    throw new HttpError(404, "invalid_link", "Document unavailable.");
  }
  return { share, row };
}

// Return only fields printed on the document. In particular, never return
// rawJson, internal notes, client contact details or unrelated records.
export const readDocument = query({ access: "anyone", agents: false, input: portalInput },
  async (_ctx, { token }) => {
    const { row, share } = await lookup(token);
    const doc = JSON.parse(row.payload) as DocumentData;
    const client = await db.system.records.get({ resource: "clients", sourceId: row.clientSourceId ?? "" });
    const contact = JSON.parse(client?.payload ?? "{}") as Address;
    const settings = await db.system.preferences.get({ section: "business" });
    const business = JSON.parse(settings?.payload ?? "{}") as Business;
    const finance = await db.system.preferences.get({ section: "finance" });
    const tax = JSON.parse(finance?.payload ?? "{}") as { taxNumber?: string; showTaxNumberOnInvoices?: boolean };
    const status = (doc.uiStatus ?? doc.status ?? "").toLowerCase();
    return JSON.stringify({
      resource: row.resource,
      document: {
        depositPercent: doc.depositPercent, depositAmount: doc.depositAmount, documentType: doc.documentType,
        proposalSections: (doc.proposalSections ?? []).map(section => ({
          id: section.id, title: section.title, type: section.type, content: section.content,
        })),
        invoiceNumber: doc.invoiceNumber, estimateNumber: doc.estimateNumber,
        createDate: doc.createDate, dueDate: doc.dueDate, currencyCode: doc.currencyCode,
        amount: doc.amount, outstanding: doc.outstanding, paidAmount: doc.paidAmount,
        status, discountTotal: doc.discountTotal, notes: doc.notes ?? doc.rawJson?.notes,
        terms: doc.terms ?? doc.rawJson?.terms, poNumber: doc.poNumber ?? doc.rawJson?.po_number,
        acceptable: row.resource === "estimates" && !share.signedAt && ["sent", "viewed", "queued"].includes(status),
        acceptedBy: { name: share.signer, acceptedAt: share.signedAt },
      },
      lines: (doc.lines ?? []).map(line => ({
        name: line.name, description: line.description, quantity: line.quantity,
        unitCostAmount: line.unitCostAmount, amount: line.amount, taxName1: line.taxName1,
        taxName2: line.taxName2, taxRate1: line.taxRate1, taxRate2: line.taxRate2,
      })),
      client: {
        organization: contact.organization, firstName: contact.firstName, lastName: contact.lastName,
        pStreet: contact.pStreet, pStreet2: contact.pStreet2, pCity: contact.pCity,
        pProvince: contact.pProvince, pCountry: contact.pCountry, pCode: contact.pCode,
      },
      business: {
        name: business.name, email: business.email, address1: business.address1, address2: business.address2,
        city: business.city, province: business.province, country: business.country, postalCode: business.postalCode,
        phone: business.businessPhone ?? business.phone, locale: business.locale, timezone: business.timezone,
        taxNumber: tax.showTaxNumberOnInvoices === false ? "" : tax.taxNumber ?? business.taxNumber,
      },
      checkoutEnabled: false,
    });
  },
);

export const acceptEstimate = mutation({
  access: "anyone", agents: false, rateLimit: "10/min",
  input: { ...portalInput, signer: f.text().min(1).max(160) },
}, async (_ctx, { token, signer }) => {
  const link = await lookup(token);
  const row = await db.system.records.update(link.row.id, {});
  const share = await db.system.shares.update(link.share.id, {});
  const doc = JSON.parse(row.payload) as DocumentData;
  const status = (doc.uiStatus ?? doc.status ?? "").toLowerCase();
  if (share.token !== token || row.visibilityState !== 0 || !signer.trim() || row.resource !== "estimates" || share.signedAt || !["sent", "viewed", "queued"].includes(status)) {
    throw new HttpError(409, "not_acceptable", "This document cannot be accepted.");
  }
  const signedAt = new Date().toISOString();
  await db.system.shares.update(share.id, { signer, signedAt });
  const signature = { name: signer, acceptedAt: signedAt };
  const accepted = {
    ...doc, accepted: true, status: "accepted", uiStatus: "accepted", acceptedBy: signature,
    rawJson: { ...doc.rawJson, ui_status: "accepted", signature },
  };
  await db.system.records.update(row.id, { payload: JSON.stringify(accepted) });
  await recordActivity("Estimate accepted", `estimates #${row.sourceId}`, signer);
  return { ok: true };
});
