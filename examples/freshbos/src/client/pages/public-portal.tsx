/** @jsxImportSource react */
import { useMemo, useRef, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "@tanstack/react-router";
import { APP_NAME, FEEDBACK_URL } from "../../shared/app-info";
import { todayISO } from "../../shared/business";
import { DocumentStatusBanner, PaperDocumentSheet, CompanyLogo } from "../components/kit";
import type { PaperCompanyInfo, PaperDocumentData } from "../components/kit/PaperDocument";
import { Loading } from "../components/ui";
import { formatDate, money } from "../lib/format";
import {
  PublicFetchError,
  businessToCompany,
  documentClient,
  documentLines,
  isProposalDocument,
  isRecord,
  num,
  parseMaybeJson,
  proposalSections,
  publicGet,
  publicPost,
  str,
  type Raw,
} from "./documents/portal-data";
import { documentDeposit } from "./documents/line-taxes";

// ============================ Shared layout ============================

function PortalFooter() {
  return (
    <footer
      className="no-print"
      style={{
        textAlign: "center",
        fontSize: 12,
        color: "#94a3b8",
        padding: "28px 0 36px",
      }}
    >
      Powered by {APP_NAME} ·{" "}
      <a href={FEEDBACK_URL} target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>
        Feedback
      </a>
    </footer>
  );
}

function PortalShell({ company, actions, children }: { company?: PaperCompanyInfo; actions?: ReactNode; children: ReactNode }) {
  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9" }}>
      <header
        className="no-print"
        style={{
          background: "#fff",
          borderBottom: "1px solid #e2e8f0",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
          {company?.logoUrl ? (
            <img src={company.logoUrl} alt={company.name} style={{ maxHeight: 36, maxWidth: 140, objectFit: "contain" }} />
          ) : null}
          <strong style={{ fontSize: 16, color: "#0f172a" }}>{company?.name}</strong>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>{actions}</div>
      </header>
      <main style={{ maxWidth: 920, margin: "0 auto", padding: "24px 16px 0" }}>{children}</main>
      <PortalFooter />
    </div>
  );
}

function PortalMessage({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <PortalShell>
      <div className="card pad" style={{ textAlign: "center", padding: "48px 32px", maxWidth: 560, margin: "48px auto" }}>
        <h2 style={{ marginTop: 0, color: "#0f172a" }}>{title}</h2>
        {children ? <div className="muted" style={{ maxWidth: 440, margin: "8px auto 0" }}>{children}</div> : null}
      </div>
    </PortalShell>
  );
}

function errorTitle(err: unknown, what: string): string {
  if (err instanceof PublicFetchError && (err.status === 404 || err.status === 410)) return `${what} not found`;
  return `We couldn't load this ${what.toLowerCase()}`;
}

function contactLine(company: PaperCompanyInfo): ReactNode {
  const who = company.name || "the sender";
  if (company.email) {
    return (
      <>
        Contact {who} at <a href={`mailto:${company.email}`}>{company.email}</a>
        {company.phone ? ` or ${company.phone}` : ""}.
      </>
    );
  }
  if (company.phone) return `Contact ${who} at ${company.phone}.`;
  return `Contact ${who} for details.`;
}

function useToken(param: "invoiceId" | "estimateId"): string {
  const params = useParams({ strict: false }) as Record<string, string | undefined>;
  return params[param] ?? "";
}

// ============================ Invoice portal ============================

type PublicInvoicePayload = {
  invoice?: Raw;
  lines?: unknown[];
  client?: unknown;
  payments?: Raw[];
  business?: Raw;
  /** Payment instructions configured by the business (shown when online payment isn't available). */
  paymentInstructions?: string;
};

function invoiceStatus(inv: Raw, today: string): "Paid" | "Partially paid" | "Overdue" | "Due" | "Draft" {
  const status = str(inv.v3Status ?? inv.displayStatus ?? inv.status).toLowerCase();
  if (status === "draft") return "Draft";
  const total = num(inv.amount);
  const outstanding = inv.outstanding != null ? num(inv.outstanding) : total;
  if (status === "paid" || (total > 0 && outstanding <= 0)) return "Paid";
  const due = str(inv.dueDate).slice(0, 10);
  if (due && due < today) return "Overdue";
  if (outstanding < total) return "Partially paid";
  return "Due";
}

export function PublicInvoicePortalPage() {
  const token = useToken("invoiceId");
  const q = useQuery({
    enabled: Boolean(token),
    queryKey: ["public-invoice", token],
    queryFn: () => publicGet<{ data?: PublicInvoicePayload }>(`/api/public/invoices/${encodeURIComponent(token)}`),
    retry: false,
  });

  if (!token) return <PortalMessage title="Invoice not found" />;
  if (q.isLoading) return <Loading />;
  if (q.isError || !q.data?.data?.invoice) {
    return (
      <PortalMessage title={errorTitle(q.error, "Invoice")}>
        This link may have expired or been revoked. Please contact the sender for a new link.
      </PortalMessage>
    );
  }

  const payload = q.data.data;
  const inv = payload.invoice as Raw;
  const raw = parseMaybeJson(inv.rawJson);
  const company = businessToCompany(payload.business);
  const timezone = str(payload.business?.timezone) || "UTC";
  const today = todayISO(timezone);
  const currency = str(inv.currencyCode) || str(payload.business?.currency) || undefined;
  const total = num(inv.amount);
  const outstanding = inv.outstanding != null ? num(inv.outstanding) : total;
  const paid = Math.max(0, num(inv.paidAmount ?? inv.paid ?? total - outstanding));
  const status = invoiceStatus(inv, today);
  const number = str(inv.invoiceNumber) || "";
  const instructions = str(payload.paymentInstructions);

  const docData: PaperDocumentData = {
    type: "invoice",
    documentNumber: number,
    issueDate: str(inv.createDate),
    dueDate: str(inv.dueDate) || undefined,
    poNumber: str(inv.poNumber ?? raw.po_number) || undefined,
    currencyCode: currency,
    client: documentClient(inv, payload.client),
    company,
    lines: documentLines(payload.lines, inv),
    discountAmount: inv.discountTotal != null ? Math.abs(num(inv.discountTotal)) : undefined,
    total,
    ...documentDeposit(inv, total),
    amountPaid: paid,
    amountDue: outstanding,
    notes: str(inv.notes),
    terms: str(inv.terms),
    accentColor: str(raw.accentColor) || undefined,
  };


  const actions = (
    <>
      <button type="button" className="btn" onClick={() => window.print()}>
        Print or save PDF
      </button>
    </>
  );

  return (
    <PortalShell company={company} actions={actions}>
      <div className="no-print" style={{ marginBottom: 14, display: "grid", gap: 10 }}>
        <DocumentStatusBanner
          status={status === "Paid" ? "paid" : status === "Overdue" ? "overdue" : status === "Partially paid" ? "partial" : "sent"}
          message={
            status === "Paid"
              ? `Invoice ${number} has been paid in full. Thank you!`
              : status === "Overdue"
                ? `Invoice ${number} was due on ${formatDate(str(inv.dueDate))}. ${money(outstanding, currency)} is outstanding.`
                : `${money(outstanding, currency)} due${inv.dueDate ? ` by ${formatDate(str(inv.dueDate))}` : ""}.`
          }
        />
        {outstanding > 0 ? (
          <div className="card pad" style={{ fontSize: 13.5, lineHeight: 1.6 }}>
            <strong>How to pay</strong>
            <div style={{ whiteSpace: "pre-line", marginTop: 4 }}>
              {instructions || (docData.terms ? "See the payment terms at the bottom of this invoice." : null)}
            </div>
            <div style={{ marginTop: 4 }}>{contactLine(company)}</div>
          </div>
        ) : null}
      </div>

      <PaperDocumentSheet data={docData} />
    </PortalShell>
  );
}

// ============================ Estimate / proposal portal ============================

type PublicEstimatePayload = {
  estimate?: Raw;
  lines?: unknown[];
  client?: unknown;
  business?: Raw;
};

export function PublicEstimatePortalPage() {
  const token = useToken("estimateId");
  const qc = useQueryClient();
  const q = useQuery({
    enabled: Boolean(token),
    queryKey: ["public-estimate", token],
    queryFn: () => publicGet<{ data?: PublicEstimatePayload }>(`/api/public/estimates/${encodeURIComponent(token)}`),
    retry: false,
  });
  const formRef = useRef<HTMLDivElement | null>(null);
  const [signerName, setSignerName] = useState("");
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const payload = q.data?.data;
  const est = (payload?.estimate ?? {}) as Raw;
  const sections = useMemo(() => proposalSections(est), [est]);

  if (!token) return <PortalMessage title="Estimate not found" />;
  if (q.isLoading) return <Loading />;
  if (q.isError || !payload?.estimate) {
    return (
      <PortalMessage title={errorTitle(q.error, "Estimate")}>
        This link may have expired or been revoked. Please contact the sender for a new link.
      </PortalMessage>
    );
  }

  const raw = parseMaybeJson(est.rawJson);
  const company = businessToCompany(payload.business);
  const isProposal = isProposalDocument(est);
  const kind = isProposal ? "proposal" : "estimate";
  const currency = str(est.currencyCode) || str(payload.business?.currency) || undefined;
  const status = str(est.uiStatus ?? est.displayStatus ?? est.status).toLowerCase();
  // The public DTO carries the signature as `acceptedBy`; older payloads kept it in rawJson.
  const signature = isRecord(est.acceptedBy) ? est.acceptedBy : isRecord(raw.signature) ? raw.signature : {};
  const isAccepted = Boolean(est.accepted) || status === "accepted" || status === "invoiced";
  // The server decides whether the client may sign (sent, not declined, archived or deleted).
  const canAccept = !isAccepted && est.acceptable !== false;
  const acceptedBy = str(signature.name ?? raw.acceptedBy);
  const acceptedAt = str(signature.acceptedAt ?? raw.acceptedAt);
  const number = str(est.estimateNumber);

  const docData: PaperDocumentData = {
    type: isProposal ? "proposal" : "estimate",
    documentNumber: number,
    issueDate: str(est.createDate),
    dueDate: str(est.dueDate ?? raw.dueDate ?? raw.expiryDate) || undefined,
    poNumber: str(est.poNumber ?? raw.po_number) || undefined,
    currencyCode: currency,
    client: documentClient(est, payload.client),
    company,
    lines: documentLines(payload.lines, est),
    discountAmount: est.discountTotal != null ? Math.abs(num(est.discountTotal)) : undefined,
    total: num(est.amount),
    ...documentDeposit(est, num(est.amount)),
    notes: str(est.notes),
    terms: str(est.terms),
    proposalSections: sections,
    acceptedAt: isAccepted ? acceptedAt || undefined : undefined,
    acceptedBy: isAccepted ? acceptedBy || undefined : undefined,
    accentColor: str(raw.accentColor) || undefined,
  };

  const accept = async () => {
    const name = signerName.trim();
    if (!name || !consent) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await publicPost(`/api/public/estimates/${encodeURIComponent(token)}/accept`, {
        signerName: name,
        // Older servers read signatureName.
        signatureName: name,
      });
      if (!res.ok) {
        setError(res.data.error || `We couldn't record your acceptance (error ${res.status}). Please try again.`);
        return;
      }
      await qc.invalidateQueries({ queryKey: ["public-estimate", token] });
    } catch {
      setError("We couldn't record your acceptance. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const actions = (
    <>
      <button type="button" className="btn" onClick={() => window.print()}>
        Print or save PDF
      </button>
      {canAccept ? (
        <button
          type="button"
          className="btn primary"
          onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
        >
          Review & accept
        </button>
      ) : null}
    </>
  );

  return (
    <PortalShell company={company} actions={actions}>
      <div className="no-print" style={{ marginBottom: 14 }}>
        <DocumentStatusBanner
          status={isAccepted ? "accepted" : "sent"}
          message={
            isAccepted
              ? `This ${kind} was accepted${acceptedBy ? ` by ${acceptedBy}` : ""}${acceptedAt ? ` on ${formatDate(acceptedAt)}` : ""}.`
              : canAccept
                ? `Please review this ${kind}${company.name ? ` from ${company.name}` : ""}. To accept it, sign at the bottom of the page.`
                : `This ${kind} can't be accepted online right now. Please contact ${company.name || "the sender"} if you have questions.`
          }
        />
      </div>

      <PaperDocumentSheet data={docData} />

      {canAccept ? (
        <div ref={formRef} className="card pad no-print" style={{ maxWidth: 860, margin: "20px 0 0", padding: 20 }}>
          <h3 style={{ marginTop: 0 }}>Accept this {kind}</h3>
          <p className="muted" style={{ marginTop: 0, fontSize: 13.5 }}>
            Type your full name to sign. Your name, the date and time, and your IP address are recorded with your acceptance.
          </p>
          <div className="field" style={{ maxWidth: 360 }}>
            <label className="req" htmlFor="signer-name">
              Your full name
            </label>
            <input
              id="signer-name"
              className="input"
              type="text"
              autoComplete="name"
              placeholder="Jane Doe"
              value={signerName}
              onChange={(e) => setSignerName(e.target.value)}
            />
          </div>
          <label style={{ display: "flex", gap: 8, alignItems: "flex-start", fontSize: 13.5, margin: "12px 0" }}>
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} style={{ marginTop: 3 }} />
            <span>
              I agree to sign this {kind} electronically and accept its terms
              {company.name ? ` with ${company.name}` : ""}.
            </span>
          </label>
          {error ? (
            <div role="alert" style={{ color: "#b91c1c", fontSize: 13, marginBottom: 10 }}>
              {error}
            </div>
          ) : null}
          <button
            type="button"
            className="btn primary"
            disabled={!signerName.trim() || !consent || submitting}
            onClick={accept}
          >
            {submitting ? "Submitting…" : `Accept ${kind}`}
          </button>
        </div>
      ) : null}
    </PortalShell>
  );
}
