/** @jsxImportSource react */
import { useMemo, useState, type ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ChevronDown,
  Landmark,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import {
  useCreateResource,
  useResourceList,
  useUpdateResource,
  type GenericRow,
} from "../lib/api";
import {
  ListTable as DataTable,
  OnboardingBanner,
  StackedCell,
  type ListColumn,
} from "../components/kit";
import { Loading } from "../components/ui";
import { useToast } from "../components/toast";
import { formatDate, money, titleCase } from "../lib/format";
import { fromMinor, toMinor } from "../../shared/business";
import { useBusinessProfile, useToday } from "../lib/business";
import { apiErrorMessage, parseAccounts, type AccountApiRow } from "./reporting/chart-of-accounts";
import { currencyChoices } from "./reporting/currencies";

// ---------- Accounting Reports Metadata ----------

type ReportCardItem = {
  id: string;
  title: string;
  description: string;
  icon: ReactNode;
};

const ACCOUNTING_REPORTS: ReportCardItem[] = [
  {
    id: "profit-loss",
    title: "Profit and Loss",
    description:
      "Helps determine what you owe in taxes and if you're making more than you're spending",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#0075dd" strokeWidth="1.7">
        <circle cx="16" cy="16" r="5.5" />
        <path d="M16 13.5v5M14.5 15h3M14.5 17h3" strokeLinecap="round" />
        <path d="M10 12V6m0 0L7.5 8.5M10 6l2.5 2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 20v6m0 0l-2.5-2.5M10 26l2.5-2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "general-ledger",
    title: "General Ledger",
    description:
      "A complete record of your transactions to help you prepare financial statements",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#0075dd" strokeWidth="1.7">
        <rect x="7" y="5" width="18" height="22" rx="2" />
        <path d="M11 5v22M15 11h6M15 15h6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "balance-sheet",
    title: "Balance Sheet",
    description:
      "A snapshot of your company's assets, liabilities, and equity at any given point in time",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#0075dd" strokeWidth="1.7">
        <rect x="6" y="7" width="20" height="19" rx="2" />
        <path d="M6 12h20M11 5v4M21 5v4" strokeLinecap="round" />
        <path d="M11 20l3-3 3 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "revenue-by-client",
    title: "Revenue by Client",
    description:
      "A breakdown of your revenue by client to help you understand your business better",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#0075dd" strokeWidth="1.7">
        <circle cx="16" cy="12" r="4.5" />
        <path d="M9 25c1.5-4 4.5-6 7-6s5.5 2 7 6" strokeLinecap="round" />
        <path d="M11 11h10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "trial-balance",
    title: "Trial Balance",
    description: "A quick gut check to make sure your books are balanced",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#0075dd" strokeWidth="1.7">
        <path d="M16 6v20M11 26h10M8 11h16" strokeLinecap="round" />
        <path d="M8 11l-3 7h6l-3-7zM24 11l-3 7h6l-3-7z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "tax-summary",
    title: "Sales Tax Summary",
    description: "Helps determine how much you owe the government in Sales Taxes",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#0075dd" strokeWidth="1.7">
        <path d="M16 6L6 12h20L16 6z" strokeLinejoin="round" />
        <path d="M9 12v11M13.5 12v11M18.5 12v11M23 12v11M6 25h20" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "cash-flow",
    title: "Cash Flow",
    description: "Overview of Cash coming in and going out of your business",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#0075dd" strokeWidth="1.7">
        <circle cx="16" cy="16" r="6" />
        <path d="M16 13v6M14.5 14.5h3M14.5 17.5h3" strokeLinecap="round" />
        <path d="M7 13a9 9 0 0115-5M25 19a9 9 0 01-15 5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "journal-entry",
    title: "Journal Entry",
    description:
      "Helps you see all the Manual Journal Entries and Adjustments made to your books",
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#0075dd" strokeWidth="1.7">
        <rect x="7" y="5" width="18" height="22" rx="2" />
        <path d="M11 5v22M15 11h6M15 15h6M15 19h4" strokeLinecap="round" />
      </svg>
    ),
  },
];

// ============================================================================
// 1. ACCOUNTING HUB PAGE
// ============================================================================

const STARRED_REPORTS_KEY = "freshbos:starred-accounting-reports";
const LEGACY_STARRED_REPORTS_KEY = "fb:starred-accounting-reports";

export function AccountingPage() {
  const navigate = useNavigate();
  const [starredReports, setStarredReports] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set();
    try {
      let raw = window.localStorage.getItem(STARRED_REPORTS_KEY);
      if (!raw) {
        raw = window.localStorage.getItem(LEGACY_STARRED_REPORTS_KEY);
        if (raw) {
          window.localStorage.setItem(STARRED_REPORTS_KEY, raw);
          window.localStorage.removeItem(LEGACY_STARRED_REPORTS_KEY);
        }
      }
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  });

  const toggleStarReport = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setStarredReports((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      if (typeof window !== "undefined") {
        window.localStorage.setItem(STARRED_REPORTS_KEY, JSON.stringify(Array.from(next)));
      }
      return next;
    });
  };

  return (
    <>

      {/* Header */}
      <div className="page-head">
        <div>
          <h1>Accounting</h1>
        </div>
      </div>

      {/* Accounting Reports */}
      <section style={{ marginBottom: 32 }}>
        <h2 style={{ margin: "0 0 14px", fontSize: 20, fontWeight: 700, color: "var(--ui-navy)" }}>
          Accounting Reports
        </h2>
        <div className="grid cols-2">
          {ACCOUNTING_REPORTS.map((rep) => {
            const isStarred = starredReports.has(rep.id);
            return (
              <div
                key={rep.id}
                className="card"
                onClick={() =>
                  navigate({
                    to: "/reports/$reportId",
                    params: (p) => ({ ...p, reportId: rep.id }),
                  })
                }
                style={{
                  padding: "18px 20px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 16,
                  cursor: "pointer",
                  position: "relative",
                  transition: "border-color 0.12s, box-shadow 0.12s",
                }}
              >
                <div style={{ flex: "none", marginTop: 2 }}>{rep.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 14.5,
                      color: "var(--ui-navy)",
                      marginBottom: 4,
                    }}
                  >
                    {rep.title}
                  </div>
                  <div style={{ fontSize: 12.5, color: "var(--text-muted)", lineHeight: 1.45 }}>
                    {rep.description}
                  </div>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label={`Favorite ${rep.title}`}
                  title={isStarred ? "Remove from favorites" : "Add to favorites"}
                  onClick={(e) => toggleStarReport(rep.id, e)}
                  style={{ width: 28, height: 28, flex: "none" }}
                >
                  <Star
                    size={16}
                    style={{
                      color: isStarred ? "#f59e0b" : "#94a3b8",
                      fill: isStarred ? "#f59e0b" : "transparent",
                    }}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Update Your Books 2-Column Bottom Cards */}
      <section>
        <h2 style={{ margin: "0 0 14px", fontSize: 20, fontWeight: 700, color: "var(--ui-navy)" }}>
          Update Your Books
        </h2>
        <div className="grid cols-2">
          <div
            className="card"
            style={{
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                stroke="#0075dd"
                strokeWidth="1.8"
                style={{ flex: "none", marginTop: 2 }}
              >
                <rect x="7" y="5" width="22" height="26" rx="2" />
                <path d="M12 5v26M16 12h8M16 17h8" strokeLinecap="round" />
              </svg>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: 15, color: "var(--ui-navy)" }}>
                  Journal Entries
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13.5,
                    color: "var(--text)",
                    lineHeight: 1.5,
                  }}
                >
                  Journal Entries allow you to create transactions and assign them to specific
                  accounts. Use these and work with your accountant to keep your books balanced.{" "}
                  <Link to="/journal-entries" className="ui-onboard-cta" style={{ fontSize: 13.5 }}>
                    Learn More
                  </Link>
                </p>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Link to="/journal-entries" className="btn">
                View Your Journal Entries
              </Link>
            </div>
          </div>

          <div
            className="card"
            style={{
              padding: "22px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 18 }}>
              <svg
                width="36"
                height="36"
                viewBox="0 0 36 36"
                fill="none"
                stroke="#0075dd"
                strokeWidth="1.8"
                style={{ flex: "none", marginTop: 2 }}
              >
                <rect x="6" y="6" width="14" height="6" rx="1.5" />
                <path d="M12 12v16M12 19h5M12 28h5" strokeLinecap="round" />
                <rect x="17" y="16" width="13" height="6" rx="1.5" />
                <rect x="17" y="25" width="13" height="6" rx="1.5" />
              </svg>
              <div>
                <h3 style={{ margin: "0 0 6px", fontSize: 15, color: "var(--ui-navy)" }}>
                  Chart of Accounts
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: 13.5,
                    color: "var(--text)",
                    lineHeight: 1.5,
                  }}
                >
                  See a list of accounts your business has across Assets, Liabilities, Equity,
                  Revenue and Expenses. Collaborate with your accountant to customize the accounts
                  for your business.{" "}
                  <Link to="/accounts" className="ui-onboard-cta" style={{ fontSize: 13.5 }}>
                    Learn More
                  </Link>
                </p>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <Link to="/accounts" className="btn">
                View Your Accounts
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ============================================================================
// 2. CHART OF ACCOUNTS PAGE
// ============================================================================

export { ChartOfAccountsPage } from "./reporting/chart-of-accounts";

// ============================================================================
// 3. JOURNAL ENTRIES PAGE
// ============================================================================

type JournalLineRow = {
  id: string;
  date: string;
  entryNumber: string;
  entryName: string;
  accountNumber: string;
  accountName: string;
  subAccountNumber: string;
  subAccountName: string;
  accountType: string;
  description: string;
  debit: number;
  credit: number;
  currency: string;
  isManual?: boolean;
};

type NewJournalDraftLine = {
  accountKey: string;
  description: string;
  debit: string;
  credit: string;
};

export function JournalEntriesPage() {
  const navigate = useNavigate();
  const toast = useToast();

  const detailsQuery = useResourceList<GenericRow>("journalEntryDetails");
  const manualQuery = useResourceList<GenericRow>("manualJournalEntries");
  const accountsQuery = useResourceList<GenericRow>("journalEntryAccounts");
  const createManualEntry = useCreateResource("manualJournalEntries");

  const profile = useBusinessProfile();
  const today = useToday();
  const [showNewModal, setShowNewModal] = useState<boolean>(false);

  // New Journal Entry form state (starts blank)
  const emptyLine = (): NewJournalDraftLine => ({ accountKey: "", description: "", debit: "", credit: "" });
  const [entryName, setEntryName] = useState("");
  const [entryDateSel, setEntryDate] = useState("");
  const [entryCurrencySel, setEntryCurrency] = useState("");
  const [entryMemo, setEntryMemo] = useState("");
  const [draftLines, setDraftLines] = useState<NewJournalDraftLine[]>(() => [emptyLine(), emptyLine()]);
  const entryDate = entryDateSel || today;
  const entryCurrency = entryCurrencySel || profile.currency;

  const openNewEntry = () => {
    setEntryName("");
    setEntryDate("");
    setEntryCurrency("");
    setEntryMemo("");
    setDraftLines([emptyLine(), emptyLine()]);
    setShowNewModal(true);
  };

  // Account picker options keyed by source IDs: "<accountSourceId>|<subAccountSourceId>"
  const accountOptions = useMemo(() => {
    const opts: Array<{ value: string; label: string }> = [];
    for (const a of parseAccounts(accountsQuery.data as AccountApiRow[] | undefined)) {
      opts.push({ value: `${a.sourceId}|`, label: `${a.accountNumber} — ${a.accountName}` });
      for (const sub of a.subAccounts) {
        opts.push({
          value: `${a.sourceId}|${sub.sourceId}`,
          label: `${[a.accountNumber, sub.number].filter(Boolean).join("-")} — ${sub.name} (${a.accountName})`,
        });
      }
    }
    return opts;
  }, [accountsQuery.data]);

  // journal_entry_details is the single source of ledger lines (manual entries write their lines there too);
  // manual_journal_entries only provides the entry name.
  const ledgerRows: JournalLineRow[] = useMemo(() => {
    const manualNames = new Map<string, string>();
    for (const m of manualQuery.data ?? []) manualNames.set(m.sourceId, String(m.title ?? ""));
    return (detailsQuery.data ?? []).map((d) => {
      const row = d as GenericRow & Record<string, unknown>;
      const accountNumber = String(row.accountNumber ?? "");
      const subNumber = String(row.subAccountNumber ?? "");
      const entryId = String(row.entryId ?? d.sourceId);
      const isManual = row.detailType === "manual";
      return {
        id: d.sourceId,
        date: String(row.userEnteredDate ?? ""),
        entryNumber: entryId,
        entryName: (isManual ? manualNames.get(entryId) : undefined) || String(row.name ?? d.title ?? "Journal Entry"),
        accountNumber,
        accountName: String(row.accountName ?? "Account"),
        subAccountNumber: accountNumber && subNumber ? `${accountNumber}-${subNumber}` : accountNumber,
        subAccountName: String(row.subAccountName ?? row.accountName ?? ""),
        accountType: isManual ? "manual" : String(row.accountType ?? ""),
        description: String(row.description || row.detailType || ""),
        debit: Number(row.debitAmount ?? 0) || 0,
        credit: Number(row.creditAmount ?? 0) || 0,
        currency: String(row.currencyCode ?? profile.currency),
        isManual,
      };
    });
  }, [manualQuery.data, detailsQuery.data, profile.currency]);

  const currencyFilterOptions = useMemo(
    () => Array.from(new Set([profile.currency, ...ledgerRows.map((r) => r.currency)])).sort(),
    [ledgerRows, profile.currency],
  );

  const totalDebitsMinor = draftLines.reduce((sum, l) => sum + toMinor(l.debit || 0), 0);
  const totalCreditsMinor = draftLines.reduce((sum, l) => sum + toMinor(l.credit || 0), 0);
  const totalDebits = fromMinor(totalDebitsMinor);
  const totalCredits = fromMinor(totalCreditsMinor);
  const diff = fromMinor(Math.abs(totalDebitsMinor - totalCreditsMinor));
  const isBalanced = totalDebitsMinor > 0 && totalDebitsMinor === totalCreditsMinor;

  const handleSaveManualEntry = async () => {
    if (!entryName.trim()) {
      toast("Please enter an entry name", "error");
      return;
    }
    const usedLines = draftLines.filter((l) => toMinor(l.debit || 0) > 0 || toMinor(l.credit || 0) > 0);
    if (usedLines.some((l) => !l.accountKey)) {
      toast("Choose an account for every line with an amount", "error");
      return;
    }
    if (!isBalanced) {
      toast("Total debits must equal total credits before saving", "error");
      return;
    }

    const lines = usedLines.map((l) => {
      const [accountSourceId, subAccountSourceId] = l.accountKey.split("|");
      return {
        accountSourceId,
        subAccountSourceId: subAccountSourceId || null,
        description: l.description || entryMemo,
        debit: fromMinor(toMinor(l.debit || 0)),
        credit: fromMinor(toMinor(l.credit || 0)),
      };
    });

    try {
      await createManualEntry.mutateAsync({
        name: entryName.trim(),
        userEnteredDate: entryDate,
        currencyCode: entryCurrency,
        description: entryMemo,
        lines,
      });
      toast(`Created journal entry "${entryName.trim()}" (${money(totalDebits, entryCurrency)})`, "success");
      setShowNewModal(false);
    } catch (err) {
      toast(apiErrorMessage(err, "Could not save the journal entry"), "error");
    }
  };

  const columns: ListColumn<JournalLineRow>[] = [
    {
      key: "date",
      header: "Date",
      sortable: true,
      sortValue: (r) => r.date,
      render: (r) => (
        <span style={{ whiteSpace: "nowrap", fontWeight: 500 }}>{formatDate(r.date)}</span>
      ),
    },
    {
      key: "entry",
      header: "Entry #",
      subHeader: "Name",
      sortable: true,
      sortValue: (r) => r.entryName.toLowerCase(),
      render: (r) => (
        <StackedCell
          primary={r.entryName}
          secondary={`Entry #${r.entryNumber}`}
          accentBarColor={r.isManual ? "#36a803" : undefined}
        />
      ),
    },
    {
      key: "account",
      header: "Account",
      subHeader: "Sub-Account",
      sortable: true,
      sortValue: (r) => r.subAccountNumber,
      render: (r) => (
        <StackedCell
          primary={`${r.subAccountNumber} · ${r.subAccountName}`}
          secondary={`${r.accountNumber} · ${r.accountName}`}
        />
      ),
    },
    {
      key: "description",
      header: "Description",
      render: (r) => <span className="muted">{titleCase(r.description)}</span>,
    },
    {
      key: "debit",
      header: "Debit",
      num: true,
      sortable: true,
      sortValue: (r) => r.debit,
      render: (r) => (
        <span
          style={{
            fontWeight: r.debit > 0 ? 600 : 400,
            color: r.debit > 0 ? "var(--ui-navy)" : "var(--text-faint)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {r.debit > 0 ? money(r.debit, r.currency) : "—"}
        </span>
      ),
    },
    {
      key: "credit",
      header: "Credit",
      num: true,
      sortable: true,
      sortValue: (r) => r.credit,
      render: (r) => (
        <span
          style={{
            fontWeight: r.credit > 0 ? 600 : 400,
            color: r.credit > 0 ? "var(--ui-navy)" : "var(--text-faint)",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {r.credit > 0 ? money(r.credit, r.currency) : "—"}
        </span>
      ),
    },
    {
      key: "currency",
      header: "Currency",
      num: true,
      render: (r) => (
        <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-muted)" }}>
          {r.currency}
        </span>
      ),
    },
  ];

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Journal Entries</h1>
        </div>
        <div className="actions">
          <button
            type="button"
            className="btn"
            style={{ fontWeight: 700 }}
            onClick={() =>
              navigate({
                to: "/reports/$reportId",
                params: (p) => ({ ...p, reportId: "journal-entry" }),
              })
            }
          >
            View Report
          </button>
          <button type="button" className="btn primary" onClick={openNewEntry}>
            <Plus size={15} /> New Journal Entry
          </button>
        </div>
      </div>

      {/* Illustrated intro card */}
      <div
        className="card"
        style={{
          padding: "28px 36px",
          marginBottom: 24,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
        }}
      >
        <svg width="72" height="72" viewBox="0 0 72 72" fill="none" style={{ flex: "none" }}>
          <circle cx="36" cy="38" r="26" fill="#FBBF24" />
          <path
            d="M22 33c2-9 10-14 20-12 7 1 13 7 13 15 0 6-3 11-7 14v5h-6v-3h-8v3h-6v-5c-5-3-7-9-6-17z"
            stroke="#0A1F44"
            strokeWidth="2.2"
            fill="#FBBF24"
          />
          <path
            d="M31 38l4 4 8-9"
            stroke="#0A1F44"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div style={{ maxWidth: 560 }}>
          <h3 style={{ margin: "0 0 8px", fontSize: 18, color: "var(--ui-navy)" }}>
            Ensure your books are up to date with Journal Entries
          </h3>
          <p style={{ margin: 0, fontSize: 13.5, color: "var(--text)", lineHeight: 1.5 }}>
            Journal Entries allow you to track transactions outside of Invoices and Expenses-like
            depreciation or loans. They give you flexibility so you can make sure your books stay
            up-to-date no matter what business activities you're documenting.{" "}
            <button
              type="button"
              className="ui-onboard-cta"
              style={{ fontSize: 13.5 }}
              onClick={openNewEntry}
            >
              Create a Journal Entry
            </button>
          </p>
        </div>
      </div>

      {/* Searchable, filterable table of ledger lines */}
      <DataTable
        title="Journal Entries"
        resourceLabel="Journal Entries"
        rows={ledgerRows}
        columns={columns}
        rowKey={(r) => r.id}
        selectable={false}
        showArchivedToggle={false}
        searchPlaceholder="Search"
        onQuickAdd={openNewEntry}
        quickAddTitle="New Journal Entry"
        filterPredicate={(r, q) =>
          [
            r.entryName,
            r.entryNumber,
            r.accountName,
            r.subAccountName,
            r.subAccountNumber,
            r.description,
            r.date,
          ].some((s) => s.toLowerCase().includes(q))
        }
        filterFields={[
          {
            key: "accountType",
            label: "Account Type",
            type: "select",
            options: ["asset", "liability", "equity", "income", "expense", "manual"],
            match: (r, val) => r.accountType.toLowerCase() === val.toLowerCase(),
          },
          {
            key: "currency",
            label: "Currency",
            type: "select",
            options: currencyFilterOptions,
            match: (r, val) => r.currency === val,
          },
          {
            key: "year",
            label: "Year",
            type: "text",
            placeholder: `e.g. ${today.slice(0, 4)}`,
            match: (r, val) => r.date.startsWith(val),
          },
        ]}
        loading={detailsQuery.isLoading}
        emptyMessage="No journal entries yet. Create one to record adjustments like depreciation or loans."
      />

      {/* New Journal Entry Double-Entry Creator Modal */}
      {showNewModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(10, 31, 68, 0.45)",
            display: "grid",
            placeItems: "center",
            zIndex: 100,
            padding: 20,
          }}
          onClick={() => setShowNewModal(false)}
        >
          <div
            className="card pad"
            style={{
              width: 820,
              maxWidth: "calc(100vw - 32px)",
              maxHeight: "calc(100vh - 48px)",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 16,
              }}
            >
              <h3 style={{ margin: 0, fontSize: 20 }}>New Manual Journal Entry</h3>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setShowNewModal(false)}
              >
                <X size={16} />
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.6fr 1fr 1fr",
                gap: 12,
                marginBottom: 12,
              }}
            >
              <div className="field">
                <label>Entry Name *</label>
                <input
                  className="input"
                  value={entryName}
                  onChange={(e) => setEntryName(e.target.value)}
                  placeholder="e.g. Month-end depreciation"
                />
              </div>
              <div className="field">
                <label>Date *</label>
                <input
                  type="date"
                  className="input"
                  value={entryDate}
                  onChange={(e) => setEntryDate(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Currency</label>
                <select
                  className="select"
                  value={entryCurrency}
                  onChange={(e) => setEntryCurrency(e.target.value)}
                >
                  {currencyChoices([entryCurrency, ...currencyFilterOptions]).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="field" style={{ marginBottom: 16 }}>
              <label>Description / Memo</label>
              <input
                className="input"
                value={entryMemo}
                onChange={(e) => setEntryMemo(e.target.value)}
                placeholder="Explain the purpose of this journal entry…"
              />
            </div>

            <table className="tbl" style={{ marginBottom: 12 }}>
              <thead>
                <tr>
                  <th style={{ width: "38%" }}>Account / Sub-Account</th>
                  <th style={{ width: "28%" }}>Line Description</th>
                  <th className="num" style={{ width: "15%" }}>
                    Debit ({entryCurrency})
                  </th>
                  <th className="num" style={{ width: "15%" }}>
                    Credit ({entryCurrency})
                  </th>
                  <th style={{ width: 40 }} />
                </tr>
              </thead>
              <tbody>
                {draftLines.map((line, idx) => (
                  <tr key={idx} style={{ cursor: "default" }}>
                    <td>
                      <select
                        className="select"
                        style={{ width: "100%" }}
                        value={line.accountKey}
                        onChange={(e) =>
                          setDraftLines((prev) =>
                            prev.map((l, i) =>
                              i === idx ? { ...l, accountKey: e.target.value } : l,
                            ),
                          )
                        }
                      >
                        <option value="">Choose an account…</option>
                        {accountOptions.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <input
                        className="input"
                        style={{ width: "100%" }}
                        placeholder="Line memo…"
                        value={line.description}
                        onChange={(e) =>
                          setDraftLines((prev) =>
                            prev.map((l, i) =>
                              i === idx ? { ...l, description: e.target.value } : l,
                            ),
                          )
                        }
                      />
                    </td>
                    <td className="num">
                      <input
                        type="number"
                        step="0.01"
                        className="input"
                        style={{ width: "100%", textAlign: "right" }}
                        placeholder="0.00"
                        value={line.debit}
                        onChange={(e) =>
                          setDraftLines((prev) =>
                            prev.map((l, i) =>
                              i === idx ? { ...l, debit: e.target.value, credit: "" } : l,
                            ),
                          )
                        }
                      />
                    </td>
                    <td className="num">
                      <input
                        type="number"
                        step="0.01"
                        className="input"
                        style={{ width: "100%", textAlign: "right" }}
                        placeholder="0.00"
                        value={line.credit}
                        onChange={(e) =>
                          setDraftLines((prev) =>
                            prev.map((l, i) =>
                              i === idx ? { ...l, credit: e.target.value, debit: "" } : l,
                            ),
                          )
                        }
                      />
                    </td>
                    <td>
                      {draftLines.length > 2 && (
                        <button
                          type="button"
                          className="btn ghost sm"
                          onClick={() =>
                            setDraftLines((prev) => prev.filter((_, i) => i !== idx))
                          }
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <button
              type="button"
              className="btn sm"
              onClick={() =>
                setDraftLines((prev) => [
                  ...prev,
                  emptyLine(),
                ])
              }
            >
              <Plus size={14} /> Add Line
            </button>

            {/* Double-Entry Totals & Difference Validation Box */}
            <div
              style={{
                marginTop: 16,
                padding: "14px 18px",
                background: isBalanced ? "#ecfdf5" : "#fef2f2",
                border: `1px solid ${isBalanced ? "#34d399" : "#fca5a5"}`,
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", gap: 24, fontSize: 14 }}>
                <div>
                  Total Debits:{" "}
                  <strong style={{ fontVariantNumeric: "tabular-nums" }}>
                    {money(totalDebits, entryCurrency)}
                  </strong>
                </div>
                <div>
                  Total Credits:{" "}
                  <strong style={{ fontVariantNumeric: "tabular-nums" }}>
                    {money(totalCredits, entryCurrency)}
                  </strong>
                </div>
              </div>
              <div
                style={{
                  fontWeight: 700,
                  color: isBalanced ? "#047857" : "#b91c1c",
                  fontSize: 14,
                }}
              >
                Difference: {money(diff, entryCurrency)}{" "}
                {isBalanced ? "✓ Balanced" : "(must be zero)"}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 8,
                marginTop: 18,
              }}
            >
              <button type="button" className="btn" onClick={() => setShowNewModal(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn primary"
                onClick={handleSaveManualEntry}
                disabled={!isBalanced || createManualEntry.isPending}
              >
                Save Journal Entry
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
