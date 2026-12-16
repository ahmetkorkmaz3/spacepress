/** @jsxImportSource react */
import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowUpDown,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  CreditCard,
  DollarSign,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Link2,
  Plus,
  Printer,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  clientNameMap,
  useCreateResource,
  useDeleteResource,
  useResourceList,
  useUpdateResource,
  type ClientRow,
  type GenericRow,
  type InvoiceRow,
  type PaymentRow,
  type Raw,
} from "../lib/api";
import {
  AmountStatusCell,
  DocumentStatusBanner,
  FolderSubTabs,
  ListTable as DataTable,
  OnboardingBanner,
  PaperDocumentSheet,
  StackedCell,
  type ListColumn,
  type FilterField,
  type PaperDocumentData,
} from "../components/kit";
import { Dropdown, EmptyState, Loading, PageHeader, StatusBadge } from "../components/ui";
import { Field, Modal, TextField } from "../components/form-bits";
import { useToast } from "../components/toast";
import { exportCsv, parseCsv, readFileText } from "../lib/csv";
import { defaultCurrency, formatDate, formatDateShort, money } from "../lib/format";
import { useToday } from "../lib/business";
import { fromMinor, toMinor } from "../../shared/business";
import { currencyOptions, parseAmount, useBaseCurrency } from "./ops/shared";

const PAYMENT_METHOD_OPTIONS = [
  "Check",
  "Bank Transfer",
  "VISA",
  "MASTERCARD",
  "AMEX",
  "PayPal",
  "Cash",
  "ACH",
  "Credit",
];


const OTHER_INCOME_CATEGORIES = [
  "Advertising",
  "Affiliate Income",
  "Consulting / Workshop",
  "Sponsorship",
  "Interest Income",
  "Refund / Rebate",
  "Royalties",
  "General Income",
];

type PaymentRowExtended = PaymentRow & {
  gateway?: string | null;
  note?: string | null;
  creditNoteSourceId?: string | null;
  fromCredit?: boolean | number | null;
  orderId?: string | null;
  transactionId?: string | null;
  orderJson?: unknown;
  visibilityState?: number | null;
};

type OnlineOrderRow = {
  id?: number;
  sourceId: string;
  paymentSourceId?: string | null;
  invoiceSourceId?: string | null;
  clientSourceId?: string | null;
  gateway?: string | null;
  chargeId?: string | null;
  transactionDate?: string | null;
  status?: string | null;
  amount?: string | null;
  feeAmount?: string | null;
  netAmount?: string | null;
  currencyCode?: string | null;
  cardType?: string | null;
  rawJson?: Raw;
};

function parseMaybeJson(val: unknown): Raw | null {
  if (!val) return null;
  if (typeof val === "object") return val as Raw;
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val);
      return typeof parsed === "object" && parsed !== null ? (parsed as Raw) : null;
    } catch {
      return null;
    }
  }
  return null;
}

function getPaymentNote(p: PaymentRowExtended): string {
  if (p.note && String(p.note).trim()) return String(p.note).trim();
  const raw = parseMaybeJson(p.rawJson);
  if (raw?.note && String(raw.note).trim()) return String(raw.note).trim();
  if (raw?.notes && String(raw.notes).trim()) return String(raw.notes).trim();
  return "";
}

function getPaymentGatewayInfo(p: PaymentRowExtended): {
  isOnline: boolean;
  gatewayName: string | null;
  chargeId: string | null;
} {
  const raw = parseMaybeJson(p.rawJson);
  const order = parseMaybeJson(p.orderJson) ?? parseMaybeJson(raw?.order);
  const gateway =
    p.gateway ||
    (raw?.gateway ? String(raw.gateway) : null) ||
    (order || p.orderId ? "Online" : null);
  const chargeId =
    (order?.order_number ? String(order.order_number) : null) ||
    (p.transactionId ? String(p.transactionId) : null) ||
    (p.orderId ? `Order #${p.orderId}` : null);
  return {
    isOnline: Boolean(gateway || order || p.orderId),
    gatewayName: gateway,
    chargeId,
  };
}

// ============================================================================
// 1. PAYMENTS PAGE (`/payments`)
// ============================================================================

type PaymentsSubTab = "invoice" | "other" | "credit_notes";

export function PaymentsPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const today = useToday();
  const baseCurrency = useBaseCurrency();

  const paymentsQuery = useResourceList<PaymentRowExtended>("payments");
  const invoicesQuery = useResourceList<InvoiceRow>("invoices");
  const clientsQuery = useResourceList<ClientRow>("clients");
  const otherIncomesQuery = useResourceList<GenericRow>("otherIncomes");
  const creditNotesQuery = useResourceList<GenericRow>("creditNotes");

  const createPayment = useCreateResource("payments");
  const updatePayment = useUpdateResource("payments");
  const deletePayment = useDeleteResource("payments");

  const createOtherIncome = useCreateResource("otherIncomes");
  const updateOtherIncome = useUpdateResource("otherIncomes");
  const deleteOtherIncome = useDeleteResource("otherIncomes");

  const createCreditNote = useCreateResource("creditNotes");
  const qc = useQueryClient();
  const deleteCreditNote = useDeleteResource("creditNotes");

  const [tab, setTab] = useState<PaymentsSubTab>("invoice");

  // Inline new-payment / edit-payment entry bar state
  const [inlinePaymentOpen, setInlinePaymentOpen] = useState(false);
  const [editingPaymentId, setEditingPaymentId] = useState<string | null>(null);
  const [payClientSourceId, setPayClientSourceId] = useState("");
  const [payInvoiceSourceId, setPayInvoiceSourceId] = useState("");
  const [payDate, setPayDate] = useState(() => today);
  const [payMethod, setPayMethod] = useState("Check");
  const [payNotes, setPayNotes] = useState("");
  const [payAmount, setPayAmount] = useState("");
  const [payCurrency, setPayCurrency] = useState(() => defaultCurrency());

  // Inline Other Income entry state
  const [inlineOtherOpen, setInlineOtherOpen] = useState(false);
  const [editingOtherId, setEditingOtherId] = useState<string | null>(null);
  const [otherSource, setOtherSource] = useState("");
  const [otherCategory, setOtherCategory] = useState("Advertising");
  const [otherDate, setOtherDate] = useState(() => today);
  const [otherMethod, setOtherMethod] = useState("Bank Transfer");
  const [otherAmount, setOtherAmount] = useState("");
  const [otherCurrency, setOtherCurrency] = useState(() => defaultCurrency());
  const [otherNote, setOtherNote] = useState("");

  // Credit Note modals state
  const [viewingCreditNote, setViewingCreditNote] = useState<GenericRow | null>(null);
  const [showNewCreditNote, setShowNewCreditNote] = useState(false);
  const [applyingCreditNote, setApplyingCreditNote] = useState<GenericRow | null>(null);

  // Import CSV modal state
  const [showImportModal, setShowImportModal] = useState(false);

  const clientNames = useMemo(() => clientNameMap(clientsQuery.data), [clientsQuery.data]);
  const clientById = useMemo(() => {
    const m = new Map<string, ClientRow>();
    for (const c of clientsQuery.data ?? []) m.set(c.sourceId, c);
    return m;
  }, [clientsQuery.data]);

  const invoiceById = useMemo(() => {
    const m = new Map<string, InvoiceRow>();
    for (const inv of invoicesQuery.data ?? []) m.set(inv.sourceId, inv);
    return m;
  }, [invoicesQuery.data]);

  const invoiceNumbers = useMemo(() => {
    const m = new Map<string, string>();
    for (const i of invoicesQuery.data ?? []) {
      m.set(i.sourceId, i.invoiceNumber ?? i.sourceId);
    }
    return m;
  }, [invoicesQuery.data]);

  const paymentRows = paymentsQuery.data ?? [];
  const otherIncomeRows = otherIncomesQuery.data ?? [];
  const creditNoteRows = creditNotesQuery.data ?? [];

  // Open inline add payment
  const openInlineAddPayment = () => {
    setEditingPaymentId(null);
    // Nothing pre-selected: the user picks the invoice the payment is for.
    setPayInvoiceSourceId("");
    setPayClientSourceId("");
    setPayDate(today);
    setPayMethod("Check");
    setPayNotes("");
    setPayAmount("");
    setPayCurrency(baseCurrency);
    setInlinePaymentOpen(true);
  };

  // Open inline edit payment
  const openInlineEditPayment = (p: PaymentRowExtended) => {
    setEditingPaymentId(p.sourceId);
    setPayInvoiceSourceId(p.invoiceSourceId ?? "");
    setPayClientSourceId(p.clientSourceId ?? "");
    setPayDate(p.date ?? today);
    setPayMethod(p.type ?? "Check");
    setPayNotes(getPaymentNote(p));
    setPayAmount(String(p.amount ?? ""));
    setPayCurrency(p.currencyCode || baseCurrency);
    setInlinePaymentOpen(true);
  };

  const handleSelectInvoiceForPayment = (invSourceId: string) => {
    setPayInvoiceSourceId(invSourceId);
    const inv = invoiceById.get(invSourceId);
    if (inv) {
      if (inv.clientSourceId) setPayClientSourceId(inv.clientSourceId);
      if (inv.currencyCode) setPayCurrency(inv.currencyCode);
      const dueCents = toMinor(inv.outstanding ?? 0);
      if (!editingPaymentId) setPayAmount(dueCents > 0 ? fromMinor(dueCents).toFixed(2) : "");
    }
  };

  const handleSaveInlinePayment = async () => {
    const parsed = parseAmount(payAmount);
    if (parsed === null || parsed <= 0) {
      toast("Please enter a payment amount greater than zero", "error");
      return;
    }
    // Integer cents for comparisons and the stored amount: no float drift.
    const amtCents = toMinor(parsed);
    const amount = fromMinor(amtCents).toFixed(2);
    const inv = payInvoiceSourceId ? invoiceById.get(payInvoiceSourceId) : undefined;
    if (!inv) {
      toast("Choose the invoice this payment is for", "error");
      return;
    }
    const effectiveClientId = inv.clientSourceId || payClientSourceId || "";
    const invCurrency = (inv.currencyCode || baseCurrency).toUpperCase();
    if (payCurrency.toUpperCase() !== invCurrency) {
      toast(`This invoice is in ${invCurrency}; record the payment in ${invCurrency}`, "error");
      return;
    }
    const outstandingCents = toMinor(inv.outstanding ?? 0);
    if (!editingPaymentId && amtCents > outstandingCents) {
      const ok = window.confirm(
        `${money(amount, invCurrency)} is more than the ${money(fromMinor(outstandingCents), invCurrency)} still owed on this invoice. Record it anyway?`,
      );
      if (!ok) return;
    }

    try {
      if (editingPaymentId) {
        await updatePayment.mutateAsync({
          sourceId: editingPaymentId,
          body: {
            invoiceSourceId: inv.sourceId,
            clientSourceId: effectiveClientId || null,
            date: payDate,
            type: payMethod,
            note: payNotes,
            amount,
            currencyCode: invCurrency,
          },
        });
        toast("Invoice payment updated", "success");
      } else {
        await createPayment.mutateAsync({
          invoiceSourceId: inv.sourceId,
          clientSourceId: effectiveClientId || null,
          date: payDate,
          type: payMethod,
          note: payNotes,
          amount,
          currencyCode: invCurrency,
        });
        toast("Invoice payment recorded", "success");
      }
    } catch (err) {
      toast(`Could not save payment: ${(err as Error).message}`, "error");
      return;
    }
    setInlinePaymentOpen(false);
    setEditingPaymentId(null);
  };

  // Invoice Payments table columns
  const paymentColumns: ListColumn<PaymentRowExtended>[] = [
    {
      key: "client_invoice",
      header: "Client / Invoice Number",
      sortable: true,
      sortValue: (p) => (clientNames.get(p.clientSourceId ?? "") ?? "").toLowerCase(),
      render: (p) => {
        const clientName = clientNames.get(p.clientSourceId ?? "") ?? "Client";
        const invNum = p.invoiceSourceId ? (invoiceNumbers.get(p.invoiceSourceId) ?? p.invoiceSourceId) : null;
        return (
          <StackedCell
            accentBarColor="#0a1f44"
            primary={clientName}
            secondary={
              invNum ? (
                <button
                  type="button"
                  style={{
                    border: 0,
                    background: "transparent",
                    padding: 0,
                    color: "var(--accent)",
                    cursor: "pointer",
                    fontSize: 12.5,
                    fontWeight: 500,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (p.invoiceSourceId) {
                      navigate({
                        to: "/invoices/$invoiceId",
                        params: (prev) => ({ ...prev, invoiceId: p.invoiceSourceId! }),
                      });
                    }
                  }}
                >
                  {invNum}
                </button>
              ) : (
                "—"
              )
            }
          />
        );
      },
    },
    {
      key: "date",
      header: "Payment Date",
      sortable: true,
      sortValue: (p) => p.date ?? "",
      render: (p) => <span style={{ fontSize: 14, color: "var(--ui-navy)" }}>{formatDateShort(p.date)}</span>,
    },
    {
      key: "type_gateway",
      header: "Type / Gateway",
      sortable: true,
      sortValue: (p) => (p.type ?? "").toLowerCase(),
      render: (p) => {
        const gw = getPaymentGatewayInfo(p);
        return (
          <StackedCell
            primary={p.type || "Check"}
            secondary={
              gw.isOnline ? (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "#4f46e5", fontWeight: 500 }}>
                  <span>{gw.gatewayName ?? "Online"}</span>
                  {gw.chargeId && <span style={{ color: "var(--text-muted)", fontWeight: 400 }}>· {gw.chargeId}</span>}
                </span>
              ) : p.fromCredit || p.creditNoteSourceId ? (
                <span>Credit Note #{p.creditNoteSourceId ?? ""}</span>
              ) : undefined
            }
          />
        );
      },
    },
    {
      key: "notes",
      header: "Internal Notes",
      render: (p) => {
        const note = getPaymentNote(p);
        return note ? (
          <span style={{ color: "var(--text-muted)", fontSize: 13 }}>{note}</span>
        ) : (
          <span className="faint">—</span>
        );
      },
    },
    {
      key: "amount",
      header: "Amount / Status",
      num: true,
      sortable: true,
      sortValue: (p) => Number(p.amount ?? 0),
      render: (p) => (
        <AmountStatusCell
          amount={p.amount}
          currency={p.currencyCode || baseCurrency}
          status="Paid"
        />
      ),
    },
  ];

  const paymentFilterFields: FilterField[] = [
    {
      key: "clientOrInvoice",
      label: "Client / Invoice #",
      type: "text",
      placeholder: "e.g. Acme Inc. or 0001",
      match: (row: PaymentRowExtended, val: string) => {
        const q = val.toLowerCase();
        const client = (clientNames.get(row.clientSourceId ?? "") ?? "").toLowerCase();
        const inv = (invoiceNumbers.get(row.invoiceSourceId ?? "") ?? row.invoiceSourceId ?? "").toLowerCase();
        return client.includes(q) || inv.includes(q);
      },
    },
    {
      key: "method",
      label: "Payment Method",
      type: "select",
      options: PAYMENT_METHOD_OPTIONS,
      match: (row: PaymentRowExtended, val: string) =>
        (row.type ?? "").toLowerCase() === val.toLowerCase(),
    },
    {
      key: "currency",
      label: "Currency",
      type: "select",
      options: currencyOptions(baseCurrency, ...paymentRows.map((p) => p.currencyCode)),
      match: (row: PaymentRowExtended, val: string) =>
        (row.currencyCode || baseCurrency).toUpperCase() === val.toUpperCase(),
    },
    {
      key: "dateFrom",
      label: "Date From",
      type: "date",
      match: (row: PaymentRowExtended, val: string) => Boolean(row.date && row.date >= val),
    },
    {
      key: "dateTo",
      label: "Date To",
      type: "date",
      match: (row: PaymentRowExtended, val: string) => Boolean(row.date && row.date <= val),
    },
  ];

  // Other Income handlers & columns
  const handleSaveOtherIncome = async () => {
    const amt = parseAmount(otherAmount);
    if (!otherSource.trim() || amt === null || amt <= 0) {
      toast("Please enter an income source and an amount greater than zero", "error");
      return;
    }
    const payload = {
      title: otherSource.trim(),
      sourceName: otherSource.trim(),
      categoryName: otherCategory,
      type: otherMethod,
      paymentType: otherMethod,
      issueDate: otherDate,
      date: otherDate,
      amount: fromMinor(toMinor(amt)).toFixed(2),
      currencyCode: otherCurrency,
      note: otherNote.trim(),
      status: "received",
    };
    try {
      if (editingOtherId) {
        await updateOtherIncome.mutateAsync({ sourceId: editingOtherId, body: payload });
        toast("Other income updated", "success");
      } else {
        await createOtherIncome.mutateAsync(payload);
        toast("Other income recorded", "success");
      }
    } catch (err) {
      toast(`Could not save income: ${(err as Error).message}`, "error");
      return;
    }
    setInlineOtherOpen(false);
    setEditingOtherId(null);
    setOtherSource("");
    setOtherAmount("");
    setOtherNote("");
  };

  const otherIncomeColumns: ListColumn<GenericRow>[] = [
    {
      key: "source",
      header: "Source / Category",
      sortable: true,
      sortValue: (r) => (r.title ?? "").toLowerCase(),
      render: (r) => {
        const raw = parseMaybeJson(r.rawJson);
        const src = r.title || String(raw?.sourceName ?? raw?.source_name ?? "Other Income");
        const cat = String(raw?.categoryName ?? raw?.category_name ?? "General Income");
        return <StackedCell accentBarColor="#36a803" primary={src} secondary={cat} />;
      },
    },
    {
      key: "date",
      header: "Date",
      sortable: true,
      sortValue: (r) => r.issueDate ?? "",
      render: (r) => {
        const raw = parseMaybeJson(r.rawJson);
        return formatDateShort(r.issueDate ?? String(raw?.date ?? ""));
      },
    },
    {
      key: "method",
      header: "Payment Method",
      render: (r) => {
        const raw = parseMaybeJson(r.rawJson);
        return r.type || String(raw?.paymentType ?? raw?.payment_type ?? "—");
      },
    },
    {
      key: "notes",
      header: "Internal Notes",
      render: (r) => {
        const raw = parseMaybeJson(r.rawJson);
        const n = String(raw?.note ?? raw?.notes ?? "");
        return n ? <span className="muted">{n}</span> : <span className="faint">—</span>;
      },
    },
    {
      key: "amount",
      header: "Amount / Status",
      num: true,
      sortable: true,
      sortValue: (r) => Number(r.amount ?? 0),
      render: (r) => (
        <AmountStatusCell
          amount={r.amount}
          currency={r.currencyCode || baseCurrency}
          status="Paid"
        />
      ),
    },
  ];

  // Credit Notes columns
  const creditNoteColumns: ListColumn<GenericRow>[] = [
    {
      key: "client_num",
      header: "Client / Credit Note Number",
      sortable: true,
      sortValue: (r) => String(r.sourceNumber ?? r.sourceId),
      render: (r) => {
        const raw = parseMaybeJson(r.rawJson);
        const clientName =
          (r.clientSourceId ? clientNames.get(r.clientSourceId) : null) ||
          r.title ||
          String(raw?.current_organization ?? raw?.organization ?? "Client");
        const cnNum = r.sourceNumber || String(raw?.credit_number ?? r.sourceId);
        return (
          <StackedCell
            accentBarColor="#592888"
            primary={clientName}
            secondary={<span style={{ color: "var(--accent)", fontWeight: 500 }}>{cnNum}</span>}
          />
        );
      },
    },
    {
      key: "date_type",
      header: "Issued Date / Type",
      sortable: true,
      sortValue: (r) => r.issueDate ?? "",
      render: (r) => {
        const raw = parseMaybeJson(r.rawJson);
        const dateStr = r.issueDate ?? String(raw?.create_date ?? raw?.date ?? "");
        const cType = String(raw?.credit_type ?? r.type ?? "Credit Note");
        return (
          <StackedCell
            primary={formatDateShort(dateStr)}
            secondary={<span style={{ textTransform: "capitalize" }}>{cType}</span>}
          />
        );
      },
    },
    {
      key: "description",
      header: "Description / Notes",
      render: (r) => {
        const raw = parseMaybeJson(r.rawJson);
        const desc = String(raw?.description ?? raw?.notes ?? "");
        const notes = String(raw?.notes ?? "");
        return (
          <StackedCell
            primary={desc || "Credit Note"}
            secondary={notes && notes !== desc ? notes : undefined}
          />
        );
      },
    },
    {
      key: "amount",
      header: "Amount / Status",
      num: true,
      sortable: true,
      sortValue: (r) => Number(r.amount ?? 0),
      render: (r) => {
        const bal = creditNoteBalance(r);
        return (
          <AmountStatusCell
            amount={r.amount}
            currency={r.currencyCode || baseCurrency}
            status={bal.label}
            subtext={
              bal.label === "Partially Applied"
                ? `${money(fromMinor(bal.remainingCents), r.currencyCode || baseCurrency)} remaining`
                : undefined
            }
          />
        );
      },
    },
  ];

  return (
    <>
      <PageHeader
        title="Payments"
        back={
          <button type="button" className="back-link" onClick={() => navigate({ to: "/payments" })}>
            <ChevronLeft size={15} /> Payments
          </button>
        }
        actions={
          <Dropdown label="More Actions">
            <button
              type="button"
              onClick={() => {
                exportCsv(
                  "invoice-payments",
                  paymentRows.map((p) => ({
                    date: p.date,
                    client: clientNames.get(p.clientSourceId ?? "") ?? "",
                    invoiceNumber: invoiceNumbers.get(p.invoiceSourceId ?? "") ?? p.invoiceSourceId ?? "",
                    method: p.type ?? "",
                    gateway: getPaymentGatewayInfo(p).gatewayName ?? "",
                    notes: getPaymentNote(p),
                    amount: p.amount,
                    currency: p.currencyCode ?? "",
                  })),
                );
                toast(`Exported ${paymentRows.length} invoice payments to CSV`, "success");
              }}
            >
              <Download size={15} /> Export Invoice Payments (CSV)
            </button>
            <button
              type="button"
              onClick={() => {
                exportCsv(
                  "credit-notes",
                  creditNoteRows.map((c) => {
                    const raw = parseMaybeJson(c.rawJson);
                    return {
                      creditNumber: c.sourceNumber ?? raw?.credit_number ?? c.sourceId,
                      client: c.title ?? raw?.organization ?? "",
                      date: c.issueDate ?? raw?.create_date ?? "",
                      type: raw?.credit_type ?? "credit",
                      description: raw?.description ?? "",
                      amount: c.amount,
                      currency: c.currencyCode ?? "",
                    };
                  }),
                );
                toast("Exported credit notes to CSV", "success");
              }}
            >
              <Download size={15} /> Export Credit Notes (CSV)
            </button>
            <button type="button" onClick={() => setShowImportModal(true)}>
              <Upload size={15} /> Import Payments (CSV)
            </button>
          </Dropdown>
        }
      />

      <OnboardingBanner
        headline="Track and Manage All Invoice Payments"
        storageKey="payments"
        columns={[
          {
            title: "See Your Invoice Income",
            description: "View all the invoice payments you've received in a single place.",
            illustration: "payment-eye",
          },
          {
            title: "Get the Bigger Picture",
            description: "See which payments make up Invoice Income on your P&L report.",
            ctaLabel: "View Report",
            onCtaClick: () =>
              navigate({
                to: "/reports/$reportId",
                params: (prev) => ({ ...prev, reportId: "profit-loss" }),
              }),
            illustration: "payment-chart",
          },
          {
            title: "Manage Payments Quickly",
            description: "Add, edit, and delete invoice payments right from here.",
            illustration: "payment-coin",
          },
        ]}
      />

      <FolderSubTabs<PaymentsSubTab>
        value={tab}
        onChange={setTab}
        tabs={[
          { value: "invoice", label: "Invoice Payments" },
          { value: "other", label: "Other Income" },
          { value: "credit_notes", label: "Credit Notes", count: creditNoteRows.length },
        ]}
      />

      {/* TAB 1: INVOICE PAYMENTS */}
      {tab === "invoice" && (
        <DataTable<PaymentRowExtended>
          title="All Invoice Payments"
          rows={paymentRows}
          columns={paymentColumns}
          rowKey={(p) => p.sourceId}
          onQuickAdd={openInlineAddPayment}
          quickAddTitle="Add a new payment"
          searchPlaceholder="Search"
          filterFields={paymentFilterFields}
          filterPredicate={(p, q) => {
            const client = clientNames.get(p.clientSourceId ?? "") ?? "";
            const inv = invoiceNumbers.get(p.invoiceSourceId ?? "") ?? p.invoiceSourceId ?? "";
            const note = getPaymentNote(p);
            const gw = getPaymentGatewayInfo(p).gatewayName ?? "";
            return [client, inv, p.type ?? "", note, gw, p.amount ?? "", p.currencyCode ?? ""].some((v) =>
              v.toLowerCase().includes(q),
            );
          }}
          noticeBanner={
            inlinePaymentOpen ? (
              <div
                className="card pad"
                style={{
                  background: "#f8fafc",
                  border: "2px solid var(--ui-green)",
                  borderRadius: 8,
                  padding: "14px 16px",
                  marginBottom: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <strong style={{ color: "var(--ui-navy)", fontSize: 13.5 }}>
                    {editingPaymentId ? "Edit Invoice Payment" : "Record New Invoice Payment"}
                  </strong>
                  <button
                    type="button"
                    className="btn ghost sm"
                    onClick={() => {
                      setInlinePaymentOpen(false);
                      setEditingPaymentId(null);
                    }}
                  >
                    <X size={14} />
                  </button>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.6fr 1fr 1fr 1.3fr 1fr auto",
                    gap: 10,
                    alignItems: "end",
                  }}
                >
                  <div className="field">
                    <label>Client / Invoice</label>
                    <select
                      className="select"
                      value={payInvoiceSourceId}
                      onChange={(e) => handleSelectInvoiceForPayment(e.target.value)}
                    >
                      <option value="">
                        {(invoicesQuery.data ?? []).length === 0 ? "No invoices yet: create one first" : "Select Invoice…"}
                      </option>
                      {/* Open invoices first (by client), then paid ones (needed when editing older payments). */}
                      {[...(invoicesQuery.data ?? [])]
                        .filter((inv) => Number(inv.visibilityState ?? 0) === 0 || inv.sourceId === payInvoiceSourceId)
                        .sort((a, b) => {
                          const ao = toMinor(a.outstanding ?? 0) > 0 ? 0 : 1;
                          const bo = toMinor(b.outstanding ?? 0) > 0 ? 0 : 1;
                          if (ao !== bo) return ao - bo;
                          const an = clientNames.get(a.clientSourceId ?? "") ?? "";
                          const bn = clientNames.get(b.clientSourceId ?? "") ?? "";
                          return an.localeCompare(bn) || String(b.createDate ?? "").localeCompare(String(a.createDate ?? ""));
                        })
                        .map((inv) => {
                          const cName = clientNames.get(inv.clientSourceId ?? "") ?? "Client";
                          const dueCents = toMinor(inv.outstanding ?? 0);
                          return (
                            <option key={inv.sourceId} value={inv.sourceId}>
                              {cName}: #{inv.invoiceNumber ?? inv.sourceId} (
                              {dueCents > 0
                                ? `${money(fromMinor(dueCents), inv.currencyCode || undefined)} due`
                                : `${money(inv.amount, inv.currencyCode || undefined)}, paid`}
                              )
                            </option>
                          );
                        })}
                    </select>
                  </div>
                  <div className="field">
                    <label>Payment Date</label>
                    <input
                      type="date"
                      className="input"
                      value={payDate}
                      onChange={(e) => setPayDate(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label>Payment Method</label>
                    <select
                      className="select"
                      value={payMethod}
                      onChange={(e) => setPayMethod(e.target.value)}
                    >
                      {PAYMENT_METHOD_OPTIONS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Internal Notes</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Add payment notes…"
                      value={payNotes}
                      onChange={(e) => setPayNotes(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label>Amount ({payCurrency})</label>
                    <div style={{ display: "flex", gap: 4 }}>
                      <input
                        type="number"
                        step="0.01"
                        className="input"
                        style={{ textAlign: "right", flex: 1 }}
                        placeholder="0.00"
                        value={payAmount}
                        onChange={(e) => setPayAmount(e.target.value)}
                      />
                      <select
                        className="select"
                        style={{ width: 74, padding: "0 6px" }}
                        value={payCurrency}
                        onChange={(e) => setPayCurrency(e.target.value)}
                      >
                        {currencyOptions(payCurrency, baseCurrency).map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      type="button"
                      className="btn primary sm"
                      style={{ height: 36, padding: "0 14px" }}
                      disabled={createPayment.isPending || updatePayment.isPending}
                      onClick={handleSaveInlinePayment}
                    >
                      <Check size={14} /> Save
                    </button>
                    <button
                      type="button"
                      className="btn sm"
                      style={{ height: 36 }}
                      onClick={() => {
                        setInlinePaymentOpen(false);
                        setEditingPaymentId(null);
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : undefined
          }
          onRowClick={(p) => {
            if (p.invoiceSourceId) {
              navigate({
                to: "/invoices/$invoiceId",
                params: (prev) => ({ ...prev, invoiceId: p.invoiceSourceId! }),
              });
            } else {
              openInlineEditPayment(p);
            }
          }}
          onEditRow={(p) => openInlineEditPayment(p)}
          onDeleteRow={async (p) => {
            const effect = p.invoiceSourceId
              ? " The linked invoice will show this amount as unpaid again."
              : "";
            if (!window.confirm(`Delete this payment of ${money(p.amount, p.currencyCode ?? undefined)}?${effect}`)) return;
            try {
              await deletePayment.mutateAsync(p.sourceId);
              toast("Payment deleted", "success");
            } catch (err) {
              toast(`Could not delete payment: ${(err as Error).message}`, "error");
            }
          }}
          onBulkDelete={async (rows) => {
            const linked = rows.filter((r) => r.invoiceSourceId).length;
            const effect = linked ? ` ${linked} linked invoice(s) will show these amounts as unpaid again.` : "";
            if (!window.confirm(`Delete ${rows.length} payment(s)?${effect}`)) return;
            const results = await Promise.allSettled(rows.map((r) => deletePayment.mutateAsync(r.sourceId)));
            const failed = results.filter((r) => r.status === "rejected").length;
            if (failed) toast(`Deleted ${rows.length - failed} payment(s); ${failed} failed`, "error");
            else toast(`Deleted ${rows.length} payment(s)`, "success");
          }}
          moreRowActions={[
            {
              label: "View Invoice",
              icon: <FileText size={14} />,
              onClick: (p) => {
                if (p.invoiceSourceId) {
                  navigate({
                    to: "/invoices/$invoiceId",
                    params: (prev) => ({ ...prev, invoiceId: p.invoiceSourceId! }),
                  });
                } else {
                  toast("No linked invoice on this payment", "default");
                }
              },
            },
          ]}
          loading={paymentsQuery.isLoading}
          resourceLabel="Invoice Payments"
        />
      )}

      {/* TAB 3: OTHER INCOME */}
      {tab === "other" && (
        <DataTable<GenericRow>
          title="All Other Income"
          rows={otherIncomeRows}
          columns={otherIncomeColumns}
          rowKey={(r) => r.sourceId}
          onQuickAdd={() => {
            setEditingOtherId(null);
            setOtherSource("");
            setOtherCategory("Advertising");
            setOtherDate(today);
            setOtherMethod("Bank Transfer");
            setOtherAmount("");
            setOtherCurrency(baseCurrency);
            setOtherNote("");
            setInlineOtherOpen(true);
          }}
          quickAddTitle="Record Other Income"
          noticeBanner={
            inlineOtherOpen ? (
              <div
                className="card pad"
                style={{
                  background: "#f8fafc",
                  border: "2px solid var(--ui-green)",
                  borderRadius: 8,
                  padding: "14px 16px",
                  marginBottom: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10 }}>
                  <strong style={{ color: "var(--ui-navy)", fontSize: 13.5 }}>
                    {editingOtherId ? "Edit Other Income" : "Record New Other Income"}
                  </strong>
                  <button type="button" className="btn ghost sm" onClick={() => setInlineOtherOpen(false)}>
                    <X size={14} />
                  </button>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1.3fr 1.1fr 0.9fr 0.9fr 1.2fr 1.1fr auto",
                    gap: 10,
                    alignItems: "end",
                  }}
                >
                  <div className="field">
                    <label>Source</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="e.g. Ad revenue, Affiliate…"
                      value={otherSource}
                      onChange={(e) => setOtherSource(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label>Category</label>
                    <select
                      className="select"
                      value={otherCategory}
                      onChange={(e) => setOtherCategory(e.target.value)}
                    >
                      {OTHER_INCOME_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Date</label>
                    <input
                      type="date"
                      className="input"
                      value={otherDate}
                      onChange={(e) => setOtherDate(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label>Payment Method</label>
                    <select
                      className="select"
                      value={otherMethod}
                      onChange={(e) => setOtherMethod(e.target.value)}
                    >
                      {PAYMENT_METHOD_OPTIONS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label>Notes</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="Internal notes…"
                      value={otherNote}
                      onChange={(e) => setOtherNote(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label>Amount ({otherCurrency})</label>
                    <div style={{ display: "flex", gap: 4 }}>
                      <input
                        type="number"
                        step="0.01"
                        className="input"
                        style={{ textAlign: "right", flex: 1 }}
                        placeholder="0.00"
                        value={otherAmount}
                        onChange={(e) => setOtherAmount(e.target.value)}
                      />
                      <select
                        className="select"
                        style={{ width: 70, padding: "0 4px" }}
                        value={otherCurrency}
                        onChange={(e) => setOtherCurrency(e.target.value)}
                      >
                        {currencyOptions(otherCurrency, baseCurrency).map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button
                      type="button"
                      className="btn primary sm"
                      style={{ height: 36, padding: "0 14px" }}
                      disabled={createOtherIncome.isPending || updateOtherIncome.isPending}
                      onClick={handleSaveOtherIncome}
                    >
                      <Check size={14} /> Save
                    </button>
                    <button
                      type="button"
                      className="btn sm"
                      style={{ height: 36 }}
                      onClick={() => setInlineOtherOpen(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            ) : undefined
          }
          onEditRow={(r) => {
            const raw = parseMaybeJson(r.rawJson);
            setEditingOtherId(r.sourceId);
            setOtherSource(r.title ?? String(raw?.sourceName ?? ""));
            setOtherCategory(String(raw?.categoryName ?? "Advertising"));
            setOtherDate(r.issueDate ?? String(raw?.date ?? today));
            setOtherMethod(r.type ?? String(raw?.paymentType ?? "Bank Transfer"));
            setOtherAmount(String(r.amount ?? ""));
            setOtherCurrency(r.currencyCode || baseCurrency);
            setOtherNote(String(raw?.note ?? ""));
            setInlineOtherOpen(true);
          }}
          onDeleteRow={async (r) => {
            if (!window.confirm("Delete this income entry? This cannot be undone.")) return;
            try {
              await deleteOtherIncome.mutateAsync(r.sourceId);
              toast("Other income entry deleted", "success");
            } catch (err) {
              toast(`Could not delete income entry: ${(err as Error).message}`, "error");
            }
          }}
          onBulkDelete={async (rows) => {
            if (!window.confirm(`Delete ${rows.length} income entr${rows.length === 1 ? "y" : "ies"}? This cannot be undone.`)) return;
            const results = await Promise.allSettled(rows.map((r) => deleteOtherIncome.mutateAsync(r.sourceId)));
            const failed = results.filter((r) => r.status === "rejected").length;
            if (failed) toast(`Deleted ${rows.length - failed} entries; ${failed} failed`, "error");
            else toast(`Deleted ${rows.length} entries`, "success");
          }}
          loading={otherIncomesQuery.isLoading}
          emptyMessage="No other income recorded yet. Click [+] above to log non-invoice income."
          resourceLabel="Other Income"
        />
      )}

      {/* TAB 4: CREDIT NOTES */}
      {tab === "credit_notes" && (
        <DataTable<GenericRow>
          title="All Credit Notes"
          rows={creditNoteRows}
          columns={creditNoteColumns}
          rowKey={(r) => r.sourceId}
          onQuickAdd={() => setShowNewCreditNote(true)}
          quickAddTitle="New Credit Note"
          onRowClick={(r) => setViewingCreditNote(r)}
          onEditRow={(r) => setViewingCreditNote(r)}
          onDeleteRow={async (r) => {
            if (!window.confirm("Delete this credit note permanently? Credit already applied to invoices stays recorded as payments.")) return;
            try {
              await deleteCreditNote.mutateAsync(r.sourceId);
              toast("Credit note deleted", "success");
            } catch (err) {
              toast(`Could not delete credit note: ${(err as Error).message}`, "error");
            }
          }}
          onBulkDelete={async (rows) => {
            if (!window.confirm(`Delete ${rows.length} credit note(s) permanently?`)) return;
            const results = await Promise.allSettled(rows.map((r) => deleteCreditNote.mutateAsync(r.sourceId)));
            const failed = results.filter((r) => r.status === "rejected").length;
            if (failed) toast(`Deleted ${rows.length - failed} credit note(s); ${failed} failed`, "error");
            else toast(`Deleted ${rows.length} credit note(s)`, "success");
          }}
          moreRowActions={[
            {
              label: "View Credit Note Sheet",
              icon: <Eye size={14} />,
              onClick: (r) => setViewingCreditNote(r),
            },
            {
              label: "Apply to Invoice",
              icon: <DollarSign size={14} />,
              onClick: (r) => setApplyingCreditNote(r),
            },
          ]}
          loading={creditNotesQuery.isLoading}
          emptyMessage="No credit notes found."
          resourceLabel="Credit Notes"
        />
      )}

      {/* Modal: Click-to-view Credit Note PaperDocumentSheet */}
      {viewingCreditNote && (
        <CreditNotePreviewModal
          creditNote={viewingCreditNote}
          clientById={clientById}
          onClose={() => setViewingCreditNote(null)}
          onApplyToInvoice={() => {
            const cn = viewingCreditNote;
            setViewingCreditNote(null);
            setApplyingCreditNote(cn);
          }}
        />
      )}

      {/* Modal: New Credit Note */}
      {showNewCreditNote && (
        <NewCreditNoteModal
          clients={clientsQuery.data ?? []}
          onClose={() => setShowNewCreditNote(false)}
          onSave={async (payload) => {
            try {
              await createCreditNote.mutateAsync(payload);
              toast("Credit note created", "success");
              setShowNewCreditNote(false);
            } catch (err) {
              toast(`Could not create credit note: ${(err as Error).message}`, "error");
            }
          }}
          saving={createCreditNote.isPending}
        />
      )}

      {/* Modal: Apply Credit Note to Invoice */}
      {applyingCreditNote && (
        <ApplyCreditToInvoiceModal
          creditNote={applyingCreditNote}
          invoices={invoicesQuery.data ?? []}
          clientNames={clientNames}
          onClose={() => setApplyingCreditNote(null)}
          onApply={async ({ invoiceSourceId, clientSourceId, amount, currencyCode }) => {
            const cnNum =
              applyingCreditNote.sourceNumber ??
              String(parseMaybeJson(applyingCreditNote.rawJson)?.credit_number ?? applyingCreditNote.sourceId);
            try {
              // The server recomputes the credit note's remaining balance and the invoice balance
              // from this payment, so the note is only "applied" once all of it has been used.
              await createPayment.mutateAsync({
                invoiceSourceId,
                clientSourceId,
                amount,
                currencyCode,
                date: today,
                type: "Credit",
                creditNoteSourceId: applyingCreditNote.sourceId,
                fromCredit: true,
                note: `Applied from Credit Note #${cnNum}`,
              });
            } catch (err) {
              toast(`Could not apply credit: ${(err as Error).message}`, "error");
              return;
            }
            await Promise.all([
              qc.invalidateQueries({ queryKey: ["resources", "creditNotes"] }),
              qc.invalidateQueries({ queryKey: ["resources", "invoices"] }),
              qc.invalidateQueries({ queryKey: ["resources", "clients"] }),
            ]);
            toast(`Applied ${money(amount, currencyCode)} from Credit Note #${cnNum}`, "success");
            setApplyingCreditNote(null);
          }}
        />
      )}

      {/* Modal: Import Payments CSV */}
      {showImportModal && (
        <ImportPaymentsCsvModal
          invoices={invoicesQuery.data ?? []}
          onClose={() => setShowImportModal(false)}
          onImport={async (items) => {
            let ok = 0;
            for (const item of items) {
              try {
                await createPayment.mutateAsync(item);
                ok++;
              } catch (err) {
                toast(
                  `Imported ${ok} of ${items.length} payments, then stopped: ${(err as Error).message}. Remove the imported rows before retrying.`,
                  "error",
                );
                return;
              }
            }
            toast(`Imported ${ok} payment(s)`, "success");
            setShowImportModal(false);
          }}
        />
      )}
    </>
  );
}

/**
 * Credit note balance from the server-maintained columns (amount, remainingAmount/balance).
 * The server recomputes the remaining credit from payments applied from the note.
 */
function creditNoteBalance(r: GenericRow): {
  totalCents: number;
  remainingCents: number;
  label: "Active" | "Partially Applied" | "Applied";
} {
  const raw = parseMaybeJson(r.rawJson) ?? {};
  const totalCents = toMinor((r.amount ?? (raw.amount as Raw | undefined)?.amount ?? 0) as string | number);
  const cols = r as unknown as { remainingAmount?: string | null; balance?: string | null };
  const stored = cols.remainingAmount ?? cols.balance ?? raw.remaining_credit;
  const remainingCents =
    stored === null || stored === undefined || stored === ""
      ? totalCents
      : Math.max(0, toMinor(stored as string | number));
  const label = remainingCents <= 0 && totalCents > 0 ? "Applied" : remainingCents < totalCents ? "Partially Applied" : "Active";
  return { totalCents, remainingCents, label };
}

// ---------- Credit Note PaperDocumentSheet Modal ----------
function CreditNotePreviewModal({
  creditNote,
  clientById,
  onClose,
  onApplyToInvoice,
}: {
  creditNote: GenericRow;
  clientById: Map<string, ClientRow>;
  onClose: () => void;
  onApplyToInvoice: () => void;
}) {
  const raw = parseMaybeJson(creditNote.rawJson) ?? {};
  const clientRow = creditNote.clientSourceId ? clientById.get(creditNote.clientSourceId) : undefined;
  const cnNumber = creditNote.sourceNumber || String(raw.credit_number ?? creditNote.sourceId);
  const currency = creditNote.currencyCode || String(raw.currency_code ?? "") || defaultCurrency();
  const amt = Number(creditNote.amount ?? (raw.amount as Raw | undefined)?.amount ?? 0);
  const desc = String(raw.description ?? raw.notes ?? "Credit Adjustment");
  const cType = String(raw.credit_type ?? creditNote.type ?? "overpayment");

  const docData: PaperDocumentData = {
    type: "credit_note",
    documentNumber: cnNumber,
    status: creditNoteBalance(creditNote).label,
    issueDate: creditNote.issueDate || String(raw.create_date ?? raw.date ?? ""),
    dueDate: cType.toUpperCase(),
    currencyCode: currency,
    client: {
      organization:
        clientRow?.organization ||
        String(raw.current_organization ?? raw.organization ?? creditNote.title ?? "Client"),
      contactName: [
        clientRow?.firstName ?? (raw.fname ? String(raw.fname) : ""),
        clientRow?.lastName ?? (raw.lname ? String(raw.lname) : ""),
      ]
        .filter(Boolean)
        .join(" "),
      email: clientRow?.email ?? undefined,
      street: String(raw.street ?? ""),
      city: String(raw.city ?? ""),
      province: String(raw.province ?? ""),
      postalCode: String(raw.code ?? ""),
      country: String(raw.country ?? ""),
    },
    lines: [
      {
        id: "cn-1",
        name: cType === "overpayment" ? "Invoice Overpayment Credit" : "Prepayment / Credit Note",
        description: desc,
        rate: amt,
        qty: 1,
        lineTotal: amt,
      },
    ],
    subtotal: amt,
    total: amt,
    amountDue: amt,
    notes: String(raw.notes ?? ""),
    terms: String(raw.terms ?? ""),
  };

  return (
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="modal"
        style={{
          width: 920,
          maxWidth: "calc(100vw - 32px)",
          maxHeight: "calc(100vh - 48px)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div className="modal-head">
          <h3>Credit Note #{cnNumber}</h3>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            <button type="button" className="btn sm" onClick={() => window.print()}>
              <Printer size={14} /> Print
            </button>
            <button type="button" className="btn primary sm" onClick={onApplyToInvoice}>
              <DollarSign size={14} /> Apply to Invoice
            </button>
            <button type="button" className="icon-x" onClick={onClose}>
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="modal-body" style={{ overflowY: "auto", background: "#f1f5f9", padding: 24 }}>
          <PaperDocumentSheet
            data={docData}
            statusBanner={
              <DocumentStatusBanner
                status={(() => {
                  const l = creditNoteBalance(creditNote).label;
                  return l === "Applied" ? "paid" : l === "Partially Applied" ? "partial" : "sent";
                })()}
                message={`Credit Note #${cnNumber} (${cType}): ${money(amt, currency)} total credit, ${money(
                  fromMinor(creditNoteBalance(creditNote).remainingCents),
                  currency,
                )} remaining`}
                actionLabel="Apply to Invoice"
                onAction={onApplyToInvoice}
              />
            }
          />
        </div>
      </div>
    </div>
  );
}

// ---------- New Credit Note Modal ----------
function NewCreditNoteModal({
  clients,
  onClose,
  onSave,
  saving,
}: {
  clients: ClientRow[];
  onClose: () => void;
  onSave: (body: Record<string, unknown>) => Promise<void>;
  saving: boolean;
}) {
  const today = useToday();
  const [clientSourceId, setClientSourceId] = useState("");
  // Blank = the server assigns the next unused number.
  const [creditNumber, setCreditNumber] = useState("");
  const [issueDate, setIssueDate] = useState(() => today);
  const [creditType, setCreditType] = useState("credit");
  const [currencyCode, setCurrencyCode] = useState(() => defaultCurrency());
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [notes, setNotes] = useState("");

  const selectedClient = clients.find((c) => c.sourceId === clientSourceId);
  const clientDisplay =
    selectedClient?.organization ||
    [selectedClient?.firstName, selectedClient?.lastName].filter(Boolean).join(" ") ||
    "Client";

  return (
    <Modal
      title="New Credit Note"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn primary"
            disabled={saving || !clientSourceId || !((parseFloat(amount) || 0) > 0)}
            onClick={() =>
              onSave({
                ...(creditNumber.trim() ? { creditNumber: creditNumber.trim() } : {}),
                title: clientDisplay,
                organization: clientDisplay,
                current_organization: clientDisplay,
                clientSourceId,
                type: creditType,
                credit_type: creditType,
                issueDate,
                create_date: issueDate,
                currencyCode,
                currency_code: currencyCode,
                amount: fromMinor(toMinor(amount)).toFixed(2),
                description: description || "Credit Note",
                notes,
                status: "created",
                display_status: "created",
              })
            }
          >
            {saving ? "Saving…" : "Save Credit Note"}
          </button>
        </>
      }
    >
      <div className="form-grid">
        <Field label="Client" required>
          {clients.length === 0 && (
            <div className="muted" style={{ fontSize: 12.5, marginBottom: 4 }}>
              Add a client first: credit notes always belong to a client.
            </div>
          )}
          <select
            className="select"
            value={clientSourceId}
            onChange={(e) => {
              setClientSourceId(e.target.value);
              const cl = clients.find((c) => c.sourceId === e.target.value);
              if (cl?.currencyCode) setCurrencyCode(cl.currencyCode);
            }}
          >
            <option value="">Select a client…</option>
            {clients.map((c) => (
              <option key={c.sourceId} value={c.sourceId}>
                {c.organization || [c.firstName, c.lastName].filter(Boolean).join(" ") || c.email}
              </option>
            ))}
          </select>
        </Field>
        <TextField
          label="Credit Note Number"
          value={creditNumber}
          onChange={setCreditNumber}
          placeholder="Assigned automatically"
        />
        <TextField label="Issue Date" type="date" value={issueDate} onChange={setIssueDate} />
        <Field label="Credit Type">
          <select className="select" value={creditType} onChange={(e) => setCreditType(e.target.value)}>
            <option value="credit">Credit Note</option>
            <option value="prepayment">Prepayment</option>
            <option value="overpayment">Overpayment</option>
          </select>
        </Field>
        <Field label="Amount" required>
          <input
            type="number"
            step="0.01"
            className="input"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </Field>
        <Field label="Currency">
          <select className="select" value={currencyCode} onChange={(e) => setCurrencyCode(e.target.value)}>
            {currencyOptions(currencyCode, defaultCurrency()).map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <TextField
          label="Description / Line Item"
          value={description}
          onChange={setDescription}
          placeholder="e.g. Service credit or overpayment adjustment"
          full
        />
        <TextField label="Internal Notes" value={notes} onChange={setNotes} full />
      </div>
    </Modal>
  );
}

// ---------- Apply Credit Note to Invoice Modal ----------
function ApplyCreditToInvoiceModal({
  creditNote,
  invoices,
  clientNames,
  onClose,
  onApply,
}: {
  creditNote: GenericRow;
  invoices: InvoiceRow[];
  clientNames: Map<string, string>;
  onClose: () => void;
  onApply: (args: {
    invoiceSourceId: string;
    clientSourceId: string | null;
    amount: string;
    currencyCode: string;
  }) => Promise<void>;
}) {
  const raw = parseMaybeJson(creditNote.rawJson) ?? {};
  const cnNumber = creditNote.sourceNumber || String(raw.credit_number ?? creditNote.sourceId);
  const currency = (creditNote.currencyCode || defaultCurrency()).toUpperCase();
  const { remainingCents } = creditNoteBalance(creditNote);
  const invoiceOutstandingCents = (i: InvoiceRow) =>
    Math.max(
      0,
      toMinor((i.outstanding ?? (i.rawJson?.outstanding as Raw | undefined)?.amount ?? i.amount ?? 0) as string | number),
    );
  // Only the credit's own client's open invoices in the same currency: never another client's,
  // and never a currency the credit can't pay without conversion.
  const matchingInvoices = useMemo(
    () =>
      invoices.filter(
        (i) =>
          Boolean(creditNote.clientSourceId) &&
          i.clientSourceId === creditNote.clientSourceId &&
          String(i.currencyCode || defaultCurrency()).toUpperCase() === currency &&
          invoiceOutstandingCents(i) > 0 &&
          Number(i.visibilityState ?? 0) === 0,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [invoices, creditNote.clientSourceId, currency],
  );

  const [invoiceId, setInvoiceId] = useState(matchingInvoices[0]?.sourceId ?? "");
  const selectedInv = matchingInvoices.find((i) => i.sourceId === invoiceId);
  const maxCents = selectedInv ? Math.min(remainingCents, invoiceOutstandingCents(selectedInv)) : remainingCents;
  const [amount, setAmount] = useState(() => fromMinor(maxCents).toFixed(2));
  const [saving, setSaving] = useState(false);
  const amountCents = /^\s*\d*\.?\d+\s*$/.test(amount) ? toMinor(amount) : NaN;
  const amountError =
    !Number.isFinite(amountCents) || amountCents <= 0
      ? "Enter an amount greater than zero."
      : amountCents > maxCents
        ? `You can apply at most ${money(fromMinor(maxCents), currency)} (the smaller of the remaining credit and the invoice balance).`
        : null;

  return (
    <Modal
      title={`Apply Credit Note #${cnNumber} to Invoice`}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn primary"
            disabled={saving || !selectedInv || Boolean(amountError) || remainingCents <= 0}
            onClick={async () => {
              if (!selectedInv || amountError) return;
              setSaving(true);
              try {
                await onApply({
                  invoiceSourceId: selectedInv.sourceId,
                  clientSourceId: selectedInv.clientSourceId ?? creditNote.clientSourceId,
                  amount: fromMinor(amountCents).toFixed(2),
                  currencyCode: currency,
                });
              } finally {
                setSaving(false);
              }
            }}
          >
            {saving ? "Applying…" : "Apply Credit"}
          </button>
        </>
      }
    >
      <div className="notice mb">
        Applying credit from <strong>Credit Note #{cnNumber}</strong>:{" "}
        {money(fromMinor(remainingCents), currency)} of {money(creditNote.amount, currency)} remaining.
      </div>
      {remainingCents <= 0 ? (
        <EmptyState message="This credit note has been fully applied." />
      ) : matchingInvoices.length === 0 ? (
        <EmptyState message={`This client has no open ${currency} invoices to apply the credit to.`} />
      ) : (
        <>
          <Field label="Target Invoice" required>
            <select
              className="select"
              value={invoiceId}
              onChange={(e) => {
                setInvoiceId(e.target.value);
                const inv = matchingInvoices.find((i) => i.sourceId === e.target.value);
                if (inv) setAmount(fromMinor(Math.min(remainingCents, invoiceOutstandingCents(inv))).toFixed(2));
              }}
            >
              {matchingInvoices.map((inv) => (
                <option key={inv.sourceId} value={inv.sourceId}>
                  #{inv.invoiceNumber ?? inv.sourceId}: {clientNames.get(inv.clientSourceId ?? "") ?? "Client"} (
                  {money(fromMinor(invoiceOutstandingCents(inv)), currency)} due)
                </option>
              ))}
            </select>
          </Field>
          <TextField label={`Amount to Apply (${currency})`} type="number" value={amount} onChange={setAmount} />
          {amountError && (
            <div style={{ color: "var(--danger, #b91c1c)", fontSize: 12.5, marginTop: 4 }}>{amountError}</div>
          )}
        </>
      )}
    </Modal>
  );
}

// ---------- Import Payments CSV Modal ----------
function ImportPaymentsCsvModal({
  invoices,
  onClose,
  onImport,
}: {
  invoices: InvoiceRow[];
  onClose: () => void;
  onImport: (rows: Array<Record<string, unknown>>) => Promise<void>;
}) {
  const [rows, setRows] = useState<Array<Record<string, unknown>>>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);

  /** Case-insensitive column lookup by any of the given header names. */
  const col = (r: Record<string, string>, ...names: string[]) => {
    for (const k of Object.keys(r)) {
      if (names.includes(k.trim().toLowerCase())) return String(r[k] ?? "").trim();
    }
    return "";
  };

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    let parsed: Array<Record<string, string>>;
    try {
      parsed = parseCsv(await readFileText(file));
    } catch (e) {
      setRows([]);
      setErrors([`Couldn't read "${file.name}": ${e instanceof Error ? e.message : String(e)}`]);
      return;
    }
    const byNumber = new Map<string, InvoiceRow>();
    for (const inv of invoices) {
      if (inv.invoiceNumber) byNumber.set(inv.invoiceNumber.trim().toLowerCase(), inv);
    }
    // Validate every row and match it to an invoice before anything is imported.
    const problems: string[] = [];
    const ready: Array<Record<string, unknown>> = [];
    parsed.forEach((r, idx) => {
      const line = idx + 2;
      const invNum = col(r, "invoice", "invoice number", "invoice #", "invoice_number");
      const date = col(r, "date", "payment date");
      const amountText = col(r, "amount");
      const method = col(r, "method", "type", "payment method");
      const note = col(r, "notes", "note");
      if (!invNum && !date && !amountText) return; // blank line
      const inv = invNum ? byNumber.get(invNum.toLowerCase()) : undefined;
      if (!invNum) problems.push(`Line ${line}: missing invoice number`);
      else if (!inv) problems.push(`Line ${line}: no invoice numbered "${invNum}"`);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) problems.push(`Line ${line}: date must be YYYY-MM-DD`);
      const amount = parseAmount(amountText);
      if (amount === null || amount <= 0) problems.push(`Line ${line}: amount must be a number greater than zero`);
      const invCurrency = (inv?.currencyCode || defaultCurrency()).toUpperCase();
      const currency = (col(r, "currency", "currency code") || invCurrency).toUpperCase();
      if (inv && currency !== invCurrency) {
        problems.push(`Line ${line}: invoice ${invNum} is in ${invCurrency}, not ${currency}`);
      }
      if (inv && amount !== null && amount > 0) {
        ready.push({
          invoiceSourceId: inv.sourceId,
          clientSourceId: inv.clientSourceId ?? null,
          date,
          type: method || "Other",
          amount: fromMinor(toMinor(amount)).toFixed(2),
          currencyCode: invCurrency,
          note,
        });
      }
    });
    if (parsed.length === 0) problems.push("No rows found in the CSV");
    setErrors(problems);
    setRows(problems.length ? [] : ready);
  };

  return (
    <Modal
      title="Import Invoice Payments (CSV)"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn primary"
            disabled={busy || rows.length === 0}
            onClick={async () => {
              setBusy(true);
              try {
                await onImport(rows);
              } finally {
                setBusy(false);
              }
            }}
          >
            {busy ? "Importing…" : `Import ${rows.length} Payment(s)`}
          </button>
        </>
      }
    >
      <p className="muted" style={{ margin: 0, fontSize: 13 }}>
        Upload a CSV file with columns: <code>invoice, date, amount, currency, method, notes</code>. Each payment
        is matched to an existing invoice by its number; dates use <code>YYYY-MM-DD</code>.
      </p>
      <input type="file" accept=".csv,text/csv" onChange={(e) => handleFile(e.target.files?.[0])} />
      {errors.length > 0 && (
        <ul style={{ margin: "8px 0 0", paddingLeft: 18, color: "var(--danger, #b91c1c)", fontSize: 12.5 }}>
          {errors.slice(0, 20).map((er) => (
            <li key={er}>{er}</li>
          ))}
          {errors.length > 20 && <li>…and {errors.length - 20} more</li>}
        </ul>
      )}
      {rows.length > 0 && <div className="notice">Ready to import {rows.length} payment(s), each matched to an invoice.</div>}
    </Modal>
  );
}
