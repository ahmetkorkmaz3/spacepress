/** @jsxImportSource react */
import { useMemo, useRef, useState, type ChangeEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Archive,
  ChevronDown,
  Download,
  FileSpreadsheet,
  Plus,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  Wrench,
} from "lucide-react";
import {
  useCreateResource,
  useDeleteResource,
  useResourceList,
  useUpdateResource,
  type GenericRow,
  type Raw,
} from "../lib/api";
import { Dropdown, PageHeader, StatusBadge } from "../components/ui";
import { Field, Modal, TextField } from "../components/form-bits";
import { MoneyInput, Select, Toggle, type Option } from "../components/inputs";
import {
  ListTable as RecordTable,
  OnboardingBanner,
  SegmentedPillSwitch,
  type BulkAction,
  type ListColumn,
} from "../components/kit";
import { useToast } from "../components/toast";
import { exportCsv } from "../lib/csv";
import { defaultCurrency, initials, money } from "../lib/format";
import { useBusinessProfile } from "../lib/business";
import { fromMinor, toMinor } from "../../shared/business";
import { currencyOptions } from "./settings/options";
export { SettingsPage } from "./settings";

// ============================================================================
// Helpers
// ============================================================================

function parseNum(v: unknown): number {
  if (v == null) return 0;
  if (typeof v === "object") {
    const amt = (v as { amount?: string | number; rate?: string | number }).amount ?? (v as { rate?: string | number }).rate;
    const n = Number(amt ?? 0);
    return Number.isFinite(n) ? n : 0;
  }
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Item/service visibility, using the same convention as the server's DELETE handler (and FreshBooks imports):
 * 0 = active, 1 = deleted (soft), 2 = archived.
 */
const VIS_ACTIVE = 0;
const VIS_DELETED = 1;
const VIS_ARCHIVED = 2;

function getVisState(row: Record<string, any>): number {
  const raw = (row?.rawJson ?? {}) as Raw;
  const v =
    row?.visibilityState ??
    row?.visibility_state ??
    raw?.vis_state ??
    raw?.visibility_state ??
    (row?.status === "deleted" ? VIS_DELETED : row?.status === "archived" ? VIS_ARCHIVED : VIS_ACTIVE);
  return Number(v) || 0;
}

/** Normalize a money amount to a 2-decimal string via integer cents (no float drift). */
function moneyString(v: unknown): string {
  return fromMinor(toMinor(parseNum(v))).toFixed(2);
}

const errMsg = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Run an action for every row, then report how many failed instead of stopping at the first error. */
async function forEachRow<T>(rows: T[], action: (row: T) => Promise<unknown>): Promise<{ ok: number; failed: number; firstError?: string }> {
  const results = await Promise.allSettled(rows.map((r) => action(r)));
  const failures = results.filter((r): r is PromiseRejectedResult => r.status === "rejected");
  return {
    ok: results.length - failures.length,
    failed: failures.length,
    firstError: failures[0] ? errMsg(failures[0].reason) : undefined,
  };
}

// ============================================================================
// 1. Items and Services Page (/items)
// ============================================================================

type ItemRecord = GenericRow & {
  name?: string | null;
  description?: string | null;
  sku?: string | null;
  inventory?: string | null;
  quantity?: string | null;
  unitCostAmount?: string | null;
  unitCostCurrencyCode?: string | null;
  tax1SourceId?: string | null;
  tax2SourceId?: string | null;
  visibilityState?: number | null;
};

type ServiceRecord = GenericRow & {
  name?: string | null;
  billable?: boolean | number | null;
  visibilityState?: number | null;
};

export function ItemsPage() {
  const navigate = useNavigate();
  const toast = useToast();

  const [tab, setTab] = useState<"items" | "services">("items");
  const [statusFilter, setStatusFilter] = useState<"all" | "archived" | "deleted">("all");
  const [createMenuOpen, setCreateMenuOpen] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [serviceModalState, setServiceModalState] = useState<{
    mode: "create" | "edit";
    service?: ServiceRecord;
    currentRate?: string;
    currentCurrency?: string;
    rateSourceId?: string;
  } | null>(null);

  const itemsQuery = useResourceList<ItemRecord>("items", undefined, { list: { visibilityState: "all" } });
  const servicesQuery = useResourceList<ServiceRecord>("services", undefined, { list: { visibilityState: "all" } });
  const serviceRatesQuery = useResourceList<GenericRow>("serviceRates");
  const taxesQuery = useResourceList<GenericRow>("taxes");

  const createItem = useCreateResource("items");
  const updateItem = useUpdateResource("items");
  const deleteItem = useDeleteResource("items");

  const createService = useCreateResource("services");
  const updateService = useUpdateResource("services");
  const deleteService = useDeleteResource("services");


  // Map tax sourceId -> formatted tax label (e.g. "1" -> "VAT (20%)")
  const taxMap = useMemo(() => {
    const map = new Map<string, { name: string; rate: string; label: string }>();
    for (const t of taxesQuery.data ?? []) {
      const raw = (t.rawJson ?? {}) as Raw;
      const name = String((t as any).name ?? raw.name ?? t.title ?? t.sourceId);
      const rate = String(t.amount ?? raw.amount ?? "0");
      const label = `${name} (${rate}%)`;
      map.set(String(t.sourceId), { name, rate, label });
      if (raw.id != null) map.set(String(raw.id), { name, rate, label });
      if (raw.taxid != null) map.set(String(raw.taxid), { name, rate, label });
    }
    return map;
  }, [taxesQuery.data]);

  // Map serviceSourceId -> rate details from /api/resources/serviceRates
  const serviceRateMap = useMemo(() => {
    const map = new Map<string, { rate: number; rateStr: string; currency: string; rateSourceId: string }>();
    for (const sr of serviceRatesQuery.data ?? []) {
      const raw = (sr.rawJson ?? {}) as any;
      const svcId = String(
        (sr as any).serviceSourceId ??
          (sr as any).service_source_id ??
          raw.serviceSourceId ??
          raw.parentSourceId ??
          raw.response?.service_rate?.service_id ??
          (String(sr.sourceId).startsWith("services:")
            ? String(sr.sourceId).slice("services:".length)
            : sr.sourceId),
      );
      const rawRate =
        sr.amount ??
        raw.rate ??
        raw.amount ??
        raw.response?.service_rate?.rate ??
        "0.00";
      const rateNum = parseNum(rawRate);
      const currency = String(sr.currencyCode ?? (sr as any).currency_code ?? raw.currencyCode ?? defaultCurrency());
      if (svcId) {
        map.set(svcId, {
          rate: rateNum,
          rateStr: rateNum.toFixed(2),
          currency,
          rateSourceId: sr.sourceId,
        });
      }
    }
    return map;
  }, [serviceRatesQuery.data]);

  // Helper to extract item fields regardless of table shape
  const extractItem = (r: ItemRecord) => {
    const raw = (r.rawJson ?? {}) as Raw;
    const name = String(r.name ?? raw.name ?? r.title ?? "—");
    const description = String(r.description ?? raw.description ?? "");
    const sku = String(r.sku ?? raw.sku ?? "");
    const stockRaw = r.inventory ?? r.quantity ?? raw.inventory ?? raw.qty;
    const stock =
      stockRaw === null || stockRaw === undefined || String(stockRaw).trim() === ""
        ? "—"
        : String(stockRaw);
    const stockNum = stock === "—" ? -1 : parseNum(stock);

    const unitCostObj = raw.unit_cost as { amount?: string; code?: string } | string | number | undefined;
    const rate = parseNum(
      r.unitCostAmount ??
        (r as any).unit_cost_amount ??
        (typeof unitCostObj === "object" && unitCostObj !== null ? unitCostObj.amount : unitCostObj) ??
        r.amount ??
        0,
    );
    const currency = String(
      r.unitCostCurrencyCode ??
        (r as any).unit_cost_currency_code ??
        (typeof unitCostObj === "object" && unitCostObj !== null ? unitCostObj.code : undefined) ??
        r.currencyCode ??
        defaultCurrency(),
    );

    const t1 = String(r.tax1SourceId ?? (r as any).tax_1_source_id ?? raw.tax1 ?? "");
    const t2 = String(r.tax2SourceId ?? (r as any).tax_2_source_id ?? raw.tax2 ?? "");
    const taxLabels: string[] = [];
    for (const tid of [t1, t2]) {
      if (!tid || tid === "0" || tid === "null" || tid === "undefined") continue;
      const found = taxMap.get(tid);
      if (found) taxLabels.push(found.label);
      else if (Number.isNaN(Number(tid))) taxLabels.push(tid);
    }

    const vis = getVisState(r);
    return {
      name,
      description,
      sku,
      stock,
      stockNum,
      rate,
      currency,
      taxesText: taxLabels.length > 0 ? taxLabels.join(", ") : "—",
      tax1: t1 && t1 !== "0" ? t1 : "",
      vis,
    };
  };

  // Helper to extract service fields joined with serviceRates
  const extractService = (s: ServiceRecord) => {
    const raw = (s.rawJson ?? {}) as Raw;
    const name = String(s.name ?? raw.name ?? s.title ?? "—");
    const description = String(raw.description ?? "");
    const billable =
      s.billable !== undefined && s.billable !== null
        ? Boolean(s.billable)
        : raw.billable !== undefined
          ? Boolean(raw.billable)
          : true;

    const rateEntry = serviceRateMap.get(String(s.sourceId));
    const fallbackRate = parseNum(s.amount ?? raw.rate ?? 0);
    const rate = rateEntry ? rateEntry.rate : fallbackRate;
    const currency = rateEntry?.currency ?? String(s.currencyCode ?? raw.currencyCode ?? defaultCurrency());

    const t1 = String(raw.tax1 ?? "");
    const taxInfo = t1 && t1 !== "0" ? taxMap.get(t1)?.label ?? t1 : "—";
    const vis = getVisState(s);

    return {
      name,
      description,
      billable,
      rate,
      currency,
      rateSourceId: rateEntry?.rateSourceId,
      taxesText: taxInfo,
      tax1: t1 && t1 !== "0" ? t1 : "",
      vis,
    };
  };

  const allItems = itemsQuery.data ?? [];
  const allServices = servicesQuery.data ?? [];

  const itemCounts = useMemo(() => {
    let active = 0;
    let archived = 0;
    let deleted = 0;
    for (const r of allItems) {
      const v = getVisState(r);
      if (v === VIS_ACTIVE) active++;
      else if (v === VIS_ARCHIVED) archived++;
      else deleted++;
    }
    return { active, archived, deleted };
  }, [allItems]);

  const serviceCounts = useMemo(() => {
    let active = 0;
    let archived = 0;
    let deleted = 0;
    for (const s of allServices) {
      const v = getVisState(s);
      if (v === VIS_ACTIVE) active++;
      else if (v === VIS_ARCHIVED) archived++;
      else deleted++;
    }
    return { active, archived, deleted };
  }, [allServices]);

  const filteredItems = useMemo(() => {
    return allItems.filter((r) => {
      const v = getVisState(r);
      if (statusFilter === "all") return v === VIS_ACTIVE;
      if (statusFilter === "archived") return v === VIS_ARCHIVED;
      return v !== VIS_ACTIVE && v !== VIS_ARCHIVED;
    });
  }, [allItems, statusFilter]);

  const filteredServices = useMemo(() => {
    return allServices.filter((s) => {
      const v = getVisState(s);
      if (statusFilter === "all") return v === VIS_ACTIVE;
      if (statusFilter === "archived") return v === VIS_ARCHIVED;
      return v !== VIS_ACTIVE && v !== VIS_ARCHIVED;
    });
  }, [allServices, statusFilter]);

  // Item row actions. Only the visibility fields are sent, so imported raw JSON is never echoed back.
  const setItemVisibility = async (row: ItemRecord, targetVis: number) => {
    await updateItem.mutateAsync({
      sourceId: row.sourceId,
      body: { vis_state: targetVis, visibilityState: targetVis },
    });
  };

  const handleSetItemVisibility = async (row: ItemRecord, targetVis: number) => {
    const info = extractItem(row);
    try {
      await setItemVisibility(row, targetVis);
      toast(targetVis === VIS_ACTIVE ? `Restored "${info.name}"` : `Archived "${info.name}"`, "success");
    } catch (e) {
      toast(`Couldn't update "${info.name}": ${errMsg(e)}`, "error");
    }
  };

  const handleDuplicateItem = async (row: ItemRecord) => {
    const info = extractItem(row);
    const copyName = `${info.name} (Copy)`;
    try {
      await createItem.mutateAsync({
        name: copyName,
        title: copyName,
        description: info.description,
        sku: info.sku,
        inventory: info.stock === "—" ? null : info.stock,
        qty: info.stock === "—" ? "1" : info.stock,
        tax1: row.tax1SourceId ?? null,
        tax2: row.tax2SourceId ?? null,
        amount: moneyString(info.rate),
        currencyCode: info.currency,
        vis_state: VIS_ACTIVE,
      });
      toast(`Duplicated "${info.name}"`, "success");
    } catch (e) {
      toast(`Couldn't duplicate "${info.name}": ${errMsg(e)}`, "error");
    }
  };

  const handleDeleteItem = async (row: ItemRecord) => {
    const info = extractItem(row);
    if (!window.confirm(`Delete "${info.name}"? You can restore it later from Deleted Items.`)) return;
    try {
      await deleteItem.mutateAsync(row.sourceId);
      toast(`Deleted "${info.name}"`, "success");
    } catch (e) {
      toast(`Couldn't delete "${info.name}": ${errMsg(e)}`, "error");
    }
  };

  // Service row actions
  const setServiceVisibility = async (row: ServiceRecord, targetVis: number) => {
    await updateService.mutateAsync({
      sourceId: row.sourceId,
      body: { vis_state: targetVis, visibilityState: targetVis },
    });
  };

  const handleSetServiceVisibility = async (row: ServiceRecord, targetVis: number) => {
    const info = extractService(row);
    try {
      await setServiceVisibility(row, targetVis);
      toast(targetVis === VIS_ACTIVE ? `Restored "${info.name}"` : `Archived "${info.name}"`, "success");
    } catch (e) {
      toast(`Couldn't update "${info.name}": ${errMsg(e)}`, "error");
    }
  };

  const handleDuplicateService = async (row: ServiceRecord) => {
    const info = extractService(row);
    const copyName = `${info.name} (Copy)`;
    try {
      // The server assigns the id and creates the service's rate in the same call.
      await createService.mutateAsync({
        name: copyName,
        title: copyName,
        description: info.description,
        billable: info.billable,
        tax1: info.tax1,
        rate: moneyString(info.rate),
        currencyCode: info.currency,
      });
      toast(`Duplicated service "${info.name}"`, "success");
    } catch (e) {
      toast(`Couldn't duplicate "${info.name}": ${errMsg(e)}`, "error");
    }
  };

  const handleDeleteService = async (row: ServiceRecord) => {
    const info = extractService(row);
    if (!window.confirm(`Delete the service "${info.name}"? You can restore it later from Deleted Services.`)) return;
    try {
      await deleteService.mutateAsync(row.sourceId);
      toast(`Deleted service "${info.name}"`, "success");
    } catch (e) {
      toast(`Couldn't delete "${info.name}": ${errMsg(e)}`, "error");
    }
  };

  const itemColumns: ListColumn<ItemRecord>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      width: "24%",
      sortValue: (r) => extractItem(r).name.toLowerCase(),
      render: (r) => {
        const info = extractItem(r);
        return (
          <div>
            <span className="cell-main" style={{ fontWeight: 600 }}>
              {info.name}
            </span>
            {info.sku && (
              <div className="cell-sub" style={{ fontSize: 11.5 }}>
                SKU: {info.sku}
              </div>
            )}
          </div>
        );
      },
    },
    {
      key: "description",
      header: "Description",
      sortable: true,
      width: "36%",
      sortValue: (r) => extractItem(r).description.toLowerCase(),
      render: (r) => {
        const { description } = extractItem(r);
        return (
          <span className="cell-sub" style={{ color: "var(--text)" }}>
            {description || <span className="faint">—</span>}
          </span>
        );
      },
    },
    {
      key: "stock",
      header: "Current Stock",
      sortable: true,
      num: true,
      width: "14%",
      sortValue: (r) => extractItem(r).stockNum,
      render: (r) => {
        const { stock } = extractItem(r);
        return <span style={{ fontVariantNumeric: "tabular-nums" }}>{stock}</span>;
      },
    },
    {
      key: "taxes",
      header: "Taxes",
      sortable: true,
      width: "12%",
      sortValue: (r) => extractItem(r).taxesText.toLowerCase(),
      render: (r) => {
        const { taxesText } = extractItem(r);
        return taxesText === "—" ? (
          <span className="faint">—</span>
        ) : (
          <span className="badge gray" style={{ fontWeight: 500 }}>
            {taxesText}
          </span>
        );
      },
    },
    {
      key: "rate",
      header: "Rate",
      sortable: true,
      num: true,
      width: "14%",
      sortValue: (r) => extractItem(r).rate,
      render: (r) => {
        const { rate, currency } = extractItem(r);
        return (
          <div style={{ display: "inline-flex", alignItems: "baseline", gap: 5 }}>
            <span style={{ fontWeight: 600, color: "var(--ui-navy)", fontVariantNumeric: "tabular-nums" }}>
              {money(rate, currency)}
            </span>
            <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{currency}</span>
          </div>
        );
      },
    },
  ];

  const serviceColumns: ListColumn<ServiceRecord>[] = [
    {
      key: "name",
      header: "Name",
      sortable: true,
      width: "28%",
      sortValue: (s) => extractService(s).name.toLowerCase(),
      render: (s) => {
        const info = extractService(s);
        return (
          <span className="cell-main" style={{ fontWeight: 600 }}>
            {info.name}
          </span>
        );
      },
    },
    {
      key: "description",
      header: "Description",
      sortable: true,
      width: "28%",
      sortValue: (s) => extractService(s).description.toLowerCase(),
      render: (s) => {
        const info = extractService(s);
        return (
          <span className="cell-sub" style={{ color: "var(--text-muted)" }}>
            {info.description || "—"}
          </span>
        );
      },
    },
    {
      key: "billable",
      header: "Billable",
      sortable: true,
      width: "14%",
      sortValue: (s) => (extractService(s).billable ? 1 : 0),
      render: (s) => {
        const { billable } = extractService(s);
        return <StatusBadge status={billable ? "Billable" : "Non-Billable"} />;
      },
    },
    {
      key: "taxes",
      header: "Taxes",
      width: "14%",
      render: (s) => {
        const { taxesText } = extractService(s);
        return taxesText === "—" ? <span className="faint">—</span> : <span className="badge gray">{taxesText}</span>;
      },
    },
    {
      key: "rate",
      header: "Rate",
      sortable: true,
      num: true,
      width: "16%",
      sortValue: (s) => extractService(s).rate,
      render: (s) => {
        const { rate, currency } = extractService(s);
        return (
          <div style={{ display: "inline-flex", alignItems: "baseline", gap: 4 }}>
            <span style={{ fontWeight: 600, color: "var(--ui-navy)", fontVariantNumeric: "tabular-nums" }}>
              {money(rate, currency)}
            </span>
            <span style={{ fontSize: 11.5, color: "var(--text-muted)" }}>/ hr</span>
          </div>
        );
      },
    },
  ];

  /** Bulk actions for the current view: Active → Archive/Delete, Archived → Restore/Delete, Deleted → Restore. */
  function buildBulkActions<T extends { sourceId: string }>(
    noun: string,
    setVisibility: (row: T, vis: number) => Promise<void>,
    remove: (sourceId: string) => Promise<unknown>,
  ): BulkAction<T>[] {
    const report = (verb: string, res: { ok: number; failed: number; firstError?: string }) => {
      if (res.ok) toast(`${verb} ${res.ok} ${noun}(s)`, "success");
      if (res.failed) toast(`${res.failed} ${noun}(s) couldn't be ${verb.toLowerCase()}: ${res.firstError ?? "unknown error"}`, "error");
    };
    const archive: BulkAction<T> = {
      label: "Archive",
      icon: <Archive size={13} />,
      onClick: async (rows, clear) => {
        report("Archived", await forEachRow(rows, (r) => setVisibility(r, VIS_ARCHIVED)));
        clear();
      },
    };
    const restore: BulkAction<T> = {
      label: "Restore",
      icon: <RotateCcw size={13} />,
      onClick: async (rows, clear) => {
        report("Restored", await forEachRow(rows, (r) => setVisibility(r, VIS_ACTIVE)));
        clear();
      },
    };
    const del: BulkAction<T> = {
      label: "Delete",
      icon: <Trash2 size={13} />,
      danger: true,
      onClick: async (rows, clear) => {
        if (!window.confirm(`Delete ${rows.length} ${noun}(s)? You can restore them later from the deleted view.`)) return;
        report("Deleted", await forEachRow(rows, (r) => remove(r.sourceId)));
        clear();
      },
    };
    if (statusFilter === "all") return [archive, del];
    if (statusFilter === "archived") return [restore, del];
    return [restore];
  }

  const itemBulkActions = buildBulkActions<ItemRecord>("item", setItemVisibility, (id) => deleteItem.mutateAsync(id));
  const serviceBulkActions = buildBulkActions<ServiceRecord>("service", setServiceVisibility, (id) =>
    deleteService.mutateAsync(id),
  );

  const handleExportCsv = () => {
    if (tab === "items") {
      exportCsv(
        "freshbos-items",
        allItems.map((r) => {
          const info = extractItem(r);
          return {
            name: info.name,
            description: info.description,
            sku: info.sku,
            current_stock: info.stock === "—" ? "" : info.stock,
            rate: moneyString(info.rate),
            currency: info.currency,
            taxes: info.taxesText === "—" ? "" : info.taxesText,
          };
        }),
      );
      toast(`Exported ${allItems.length} items to CSV`, "success");
    } else {
      exportCsv(
        "freshbos-services",
        allServices.map((s) => {
          const info = extractService(s);
          return {
            name: info.name,
            description: info.description,
            billable: info.billable ? "Yes" : "No",
            hourly_rate: moneyString(info.rate),
            currency: info.currency,
            taxes: info.taxesText === "—" ? "" : info.taxesText,
          };
        }),
      );
      toast(`Exported ${allServices.length} services to CSV`, "success");
    }
  };

  const counts = tab === "items" ? itemCounts : serviceCounts;

  return (
    <>
      <PageHeader
        title="Items and Services"
        actions={
          <>
            <Dropdown label="More Actions">
              <button type="button" onClick={() => setShowImportModal(true)}>
                <Upload size={15} /> Import Items
              </button>
              <button type="button" onClick={handleExportCsv}>
                <Download size={15} /> Export {tab === "items" ? "Items" : "Services"}
              </button>
            </Dropdown>

            <div className="dropdown">
              <div className="btn-split">
                <button
                  type="button"
                  onClick={() => {
                    if (tab === "items") navigate({ to: "/items/new" });
                    else setServiceModalState({ mode: "create" });
                  }}
                >
                  Create New ...
                </button>
                <button
                  type="button"
                  className="split-caret"
                  aria-label="Create New options"
                  onClick={() => setCreateMenuOpen((v) => !v)}
                >
                  <ChevronDown size={15} />
                </button>
              </div>
              {createMenuOpen && (
                <div className="menu" onClick={() => setCreateMenuOpen(false)}>
                  <button type="button" onClick={() => navigate({ to: "/items/new" })}>
                    <Plus size={15} /> New Item
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setTab("services");
                      setServiceModalState({ mode: "create" });
                    }}
                  >
                    <Wrench size={15} /> New Service
                  </button>
                </div>
              )}
            </div>
          </>
        }
      />

      {/* Centered Segmented Pill Switch: Items | Services */}
      <SegmentedPillSwitch
        options={[
          { value: "items", label: "Items" },
          { value: "services", label: "Services" },
        ]}
        value={tab}
        onChange={(next) => {
          setTab(next);
          setStatusFilter("all");
        }}
      />

      {/* Bordered All | Archived filter bar above table */}
      <div
        role="tablist"
        aria-label="Filter items by status"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          background: "#ffffff",
          border: "1px solid #cbd5e1",
          borderRadius: 6,
          padding: "6px 10px",
          marginBottom: 14,
        }}
      >
        <button
          type="button"
          role="tab"
          aria-selected={statusFilter === "all"}
          onClick={() => setStatusFilter("all")}
          style={{
            border: 0,
            background: statusFilter === "all" ? "#e1effe" : "transparent",
            color: statusFilter === "all" ? "#0075dd" : "var(--ui-navy)",
            fontWeight: 700,
            fontSize: 13.5,
            padding: "5px 12px",
            borderRadius: 5,
            cursor: "pointer",
          }}
        >
          All
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={statusFilter === "archived"}
          onClick={() => setStatusFilter("archived")}
          style={{
            border: 0,
            background: statusFilter === "archived" ? "#e1effe" : "transparent",
            color: statusFilter === "archived" ? "#0075dd" : "var(--ui-navy)",
            fontWeight: 700,
            fontSize: 13.5,
            padding: "5px 12px",
            borderRadius: 5,
            cursor: "pointer",
          }}
        >
          Archived{counts.archived > 0 ? ` (${counts.archived})` : ""}
        </button>
        {statusFilter === "deleted" && (
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 8 }}>
            <span className="badge red">Viewing deleted {tab === "items" ? "items" : "services"}</span>
            <button type="button" className="btn sm" onClick={() => setStatusFilter("all")}>
              Back to All
            </button>
          </div>
        )}
      </div>

      {tab === "items" ? (
        <>
          <RecordTable<ItemRecord>
            title="All Items"
            rows={filteredItems}
            columns={itemColumns}
            rowKey={(r) => r.sourceId}
            onQuickAdd={() => navigate({ to: "/items/new" })}
            quickAddTitle="New Item"
            onRowClick={(r) =>
              navigate({ to: "/items/$itemId/edit", params: (p) => ({ ...p, itemId: r.sourceId }) })
            }
            searchPlaceholder="Search"
            filterPredicate={(r, q) => {
              const info = extractItem(r);
              return (
                info.name.toLowerCase().includes(q) ||
                info.description.toLowerCase().includes(q) ||
                info.sku.toLowerCase().includes(q) ||
                info.taxesText.toLowerCase().includes(q)
              );
            }}
            filterFields={[
              {
                key: "tax",
                label: "Tax",
                type: "select",
                options: Array.from(taxMap.values()).map((t) => ({ value: t.name, label: t.label })),
                match: (r, val) => extractItem(r).taxesText.toLowerCase().includes(val.toLowerCase()),
              },
              {
                key: "currency",
                label: "Currency",
                type: "select",
                options: Array.from(new Set(allItems.map((r) => extractItem(r).currency.toUpperCase()))).sort(),
                match: (r, val) => extractItem(r).currency.toUpperCase() === val.toUpperCase(),
              },
            ]}
            bulkActions={itemBulkActions}
            onEditRow={(r) =>
              navigate({ to: "/items/$itemId/edit", params: (p) => ({ ...p, itemId: r.sourceId }) })
            }
            onDuplicateRow={statusFilter === "all" ? handleDuplicateItem : undefined}
            onArchiveRow={statusFilter === "all" ? (r) => handleSetItemVisibility(r, VIS_ARCHIVED) : undefined}
            onDeleteRow={statusFilter !== "deleted" ? handleDeleteItem : undefined}
            moreRowActions={
              statusFilter === "all"
                ? undefined
                : [{ label: "Restore", icon: <RotateCcw size={14} />, onClick: (r) => handleSetItemVisibility(r, VIS_ACTIVE) }]
            }
            // Rows are already filtered by status above; report them all as "active" so the table shows them.
            getVisibilityState={() => 0}
            showArchivedToggle={false}
            pageSizeDefault={30}
            loading={itemsQuery.isLoading}
            emptyMessage={
              statusFilter === "archived"
                ? "No archived items found."
                : statusFilter === "deleted"
                  ? "No deleted items found."
                  : "No items yet."
            }
          />

          {/* Centered View Deleted Items button */}
          <div className="ui-archived-footer">
            <button
              type="button"
              className="ui-view-archived-btn"
              onClick={() => setStatusFilter((prev) => (prev === "deleted" ? "all" : "deleted"))}
            >
              {statusFilter === "deleted"
                ? "View Active Items"
                : `View Deleted Items${itemCounts.deleted > 0 ? ` (${itemCounts.deleted})` : ""}`}
            </button>
          </div>
        </>
      ) : (
        <>
          <RecordTable<ServiceRecord>
            title="All Services"
            rows={filteredServices}
            columns={serviceColumns}
            rowKey={(s) => s.sourceId}
            onQuickAdd={() => setServiceModalState({ mode: "create" })}
            quickAddTitle="New Service"
            onRowClick={(s) => {
              const info = extractService(s);
              setServiceModalState({
                mode: "edit",
                service: s,
                currentRate: moneyString(info.rate),
                currentCurrency: info.currency,
                rateSourceId: info.rateSourceId,
              });
            }}
            searchPlaceholder="Search"
            filterPredicate={(s, q) => {
              const info = extractService(s);
              return (
                info.name.toLowerCase().includes(q) ||
                info.description.toLowerCase().includes(q) ||
                String(info.rate).includes(q)
              );
            }}
            filterFields={[
              {
                key: "billable",
                label: "Billable Status",
                type: "select",
                options: ["Billable", "Non-Billable"],
                match: (s, val) =>
                  val === "Billable" ? extractService(s).billable : !extractService(s).billable,
              },
            ]}
            bulkActions={serviceBulkActions}
            onEditRow={(s) => {
              const info = extractService(s);
              setServiceModalState({
                mode: "edit",
                service: s,
                currentRate: moneyString(info.rate),
                currentCurrency: info.currency,
                rateSourceId: info.rateSourceId,
              });
            }}
            onDuplicateRow={statusFilter === "all" ? handleDuplicateService : undefined}
            onArchiveRow={statusFilter === "all" ? (s) => handleSetServiceVisibility(s, VIS_ARCHIVED) : undefined}
            onDeleteRow={statusFilter !== "deleted" ? handleDeleteService : undefined}
            moreRowActions={
              statusFilter === "all"
                ? undefined
                : [{ label: "Restore", icon: <RotateCcw size={14} />, onClick: (s) => handleSetServiceVisibility(s, VIS_ACTIVE) }]
            }
            // Rows are already filtered by status above; report them all as "active" so the table shows them.
            getVisibilityState={() => 0}
            showArchivedToggle={false}
            pageSizeDefault={30}
            loading={servicesQuery.isLoading}
            emptyMessage={
              statusFilter === "archived"
                ? "No archived services found."
                : statusFilter === "deleted"
                  ? "No deleted services found."
                  : "No services yet."
            }
          />

          <div className="ui-archived-footer">
            <button
              type="button"
              className="ui-view-archived-btn"
              onClick={() => setStatusFilter((prev) => (prev === "deleted" ? "all" : "deleted"))}
            >
              {statusFilter === "deleted"
                ? "View Active Services"
                : `View Deleted Services${serviceCounts.deleted > 0 ? ` (${serviceCounts.deleted})` : ""}`}
            </button>
          </div>
        </>
      )}

      {/* Import Items CSV Modal */}
      {showImportModal && (
        <ImportItemsCsvModal
          onClose={() => setShowImportModal(false)}
          onImport={async (rows) => {
            let imported = 0;
            const errors: string[] = [];
            for (const row of rows) {
              try {
                await createItem.mutateAsync({
                  name: row.name,
                  title: row.name,
                  description: row.description,
                  sku: row.sku,
                  inventory: row.stock || null,
                  qty: row.stock || "1",
                  amount: moneyString(row.rate),
                  currencyCode: row.currency || defaultCurrency(),
                  vis_state: VIS_ACTIVE,
                });
                imported++;
              } catch (e) {
                errors.push(`${row.name}: ${errMsg(e)}`);
              }
            }
            if (imported) toast(`Imported ${imported} item(s) from CSV`, "success");
            if (errors.length) {
              toast(`${errors.length} row(s) failed. First error: ${errors[0]}`, "error");
              return;
            }
            setShowImportModal(false);
          }}
        />
      )}

      {/* New / Edit Service Modal (persists to /api/resources/services AND /api/resources/serviceRates) */}
      {serviceModalState && (
        <ServiceFormModal
          mode={serviceModalState.mode}
          service={serviceModalState.service}
          initialRate={serviceModalState.currentRate}
          initialCurrency={serviceModalState.currentCurrency}
          rateSourceId={serviceModalState.rateSourceId}
          taxOptions={Array.from(taxMap.entries()).map(([id, t]) => ({ value: id, label: t.label }))}
          onClose={() => setServiceModalState(null)}
          onSave={async (values) => {
            const rate = moneyString(values.rate);
            try {
              if (serviceModalState.mode === "create") {
                // The server assigns the id and creates the service's rate in the same call.
                await createService.mutateAsync({
                  name: values.name,
                  title: values.name,
                  description: values.description,
                  billable: values.billable,
                  tax1: values.tax1,
                  rate,
                  currencyCode: values.currency,
                });
                toast(`Service "${values.name}" created`, "success");
              } else if (serviceModalState.service) {
                // Sending rate + currency updates the service's rate in the same request.
                await updateService.mutateAsync({
                  sourceId: serviceModalState.service.sourceId,
                  body: {
                    name: values.name,
                    title: values.name,
                    description: values.description,
                    billable: values.billable,
                    tax1: values.tax1,
                    rate,
                    currencyCode: values.currency,
                  },
                });
                toast(`Service "${values.name}" updated`, "success");
              }
              setServiceModalState(null);
            } catch (e) {
              toast(`Couldn't save service: ${errMsg(e)}`, "error");
            }
          }}
        />
      )}
    </>
  );
}

function ServiceFormModal({
  mode,
  service,
  initialRate = "0.00",
  initialCurrency = defaultCurrency(),
  taxOptions,
  onClose,
  onSave,
}: {
  mode: "create" | "edit";
  service?: ServiceRecord;
  initialRate?: string;
  initialCurrency?: string;
  rateSourceId?: string;
  taxOptions: Option[];
  onClose: () => void;
  onSave: (values: {
    name: string;
    description: string;
    rate: string;
    currency: string;
    billable: boolean;
    tax1: string;
  }) => Promise<void>;
}) {
  const toast = useToast();
  const raw = (service?.rawJson ?? {}) as Raw;
  const [name, setName] = useState(String(service?.name ?? raw.name ?? service?.title ?? ""));
  const [description, setDescription] = useState(String(raw.description ?? ""));
  const [rate, setRate] = useState(initialRate);
  const [currency, setCurrency] = useState(initialCurrency);
  const [billable, setBillable] = useState(
    service?.billable !== undefined && service?.billable !== null
      ? Boolean(service.billable)
      : raw.billable !== undefined
        ? Boolean(raw.billable)
        : true,
  );
  const [tax1, setTax1] = useState(String(raw.tax1 ?? ""));
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim()) {
      toast("Please enter a service name", "error");
      return;
    }
    setSaving(true);
    try {
      await onSave({
        name: name.trim(),
        description: description.trim(),
        rate: rate || "0.00",
        currency,
        billable,
        tax1,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      title={mode === "create" ? "New Service" : `Edit Service — ${name || "Service"}`}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="btn primary" disabled={saving} onClick={handleSubmit}>
            {saving ? "Saving…" : mode === "create" ? "Create Service" : "Save Service"}
          </button>
        </>
      }
    >
      <div className="form-grid">
        <TextField label="Service Name" value={name} onChange={setName} required full placeholder="e.g. Web Development" />
        <TextField
          label="Description"
          value={description}
          onChange={setDescription}
          full
          placeholder="Optional description shown on invoices & time entries"
        />
        <Field label="Hourly Rate">
          <MoneyInput value={rate} onChange={setRate} currency={currency} />
        </Field>
        <Field label="Currency">
          <Select value={currency} options={currencyOptions(currency)} onChange={setCurrency} searchable />
        </Field>
        <Field label="Default Tax" full>
          <Select
            value={tax1}
            options={[{ value: "", label: "No Tax" }, ...taxOptions]}
            onChange={setTax1}
          />
        </Field>
        <Field label="Billable Service" full>
          <Toggle
            checked={billable}
            onChange={setBillable}
            label="Mark hours tracked against this service as billable to clients"
          />
        </Field>
      </div>
    </Modal>
  );
}

function ImportItemsCsvModal({
  onClose,
  onImport,
}: {
  onClose: () => void;
  onImport: (
    rows: Array<{ name: string; description: string; sku: string; stock: string; rate: string; currency: string }>,
  ) => Promise<void>;
}) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [csvText, setCsvText] = useState("");
  const [importing, setImporting] = useState(false);

  const parsedRows = useMemo(() => {
    const lines = csvText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length <= 1) return [];
    return lines.slice(1).map((line) => {
      const cols = line
        .split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/)
        .map((c) => c.replace(/^"|"$/g, "").trim());
      return {
        name: cols[0] || "Imported Item",
        description: cols[1] || "",
        sku: cols[2] || "",
        stock: cols[3] || "",
        rate: cols[4] || "0.00",
        currency: cols[5] || defaultCurrency(),
      };
    });
  }, [csvText]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setCsvText(reader.result);
    };
    reader.readAsText(file);
  };

  return (
    <Modal
      title="Import Items from CSV"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn primary"
            disabled={importing || parsedRows.length === 0}
            onClick={async () => {
              setImporting(true);
              try {
                await onImport(parsedRows);
              } finally {
                setImporting(false);
              }
            }}
          >
            {importing ? "Importing…" : `Import ${parsedRows.length} Item(s)`}
          </button>
        </>
      }
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 14px",
            background: "#f8fafc",
            border: "1px dashed #94a3b8",
            borderRadius: 8,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <FileSpreadsheet size={20} style={{ color: "var(--accent)" }} />
            <div>
              <div style={{ fontWeight: 600, fontSize: 13.5 }}>Upload a CSV file or edit rows below</div>
              <div className="muted" style={{ fontSize: 12 }}>
                Columns: Name, Description, SKU, Stock, Rate, Currency
              </div>
            </div>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,text/csv"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />
          <div style={{ display: "flex", gap: 6 }}>
            <button
              type="button"
              className="btn sm ghost"
              onClick={() => {
                const blob = new Blob([`Name,Description,SKU,Stock,Rate,Currency\n`], { type: "text/csv" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "freshbos-items-template.csv";
                a.click();
                URL.revokeObjectURL(url);
              }}
            >
              <Download size={14} /> Template
            </button>
            <button type="button" className="btn sm" onClick={() => fileInputRef.current?.click()}>
              <Upload size={14} /> Choose CSV File
            </button>
          </div>
        </div>

        <Field label="CSV Content" full>
          <textarea
            className="input"
            style={{ minHeight: 110, fontFamily: "monospace", fontSize: 12.5, padding: 10 }}
            value={csvText}
            onChange={(e) => setCsvText(e.target.value)}
            placeholder={`Name,Description,SKU,Stock,Rate,Currency\n"Sample Service","Example description",SKU-001,10,100.00,${defaultCurrency()}`}
          />
        </Field>

        {parsedRows.length > 0 && (
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-muted)", marginBottom: 6 }}>
              Preview ({parsedRows.length} items ready to import)
            </div>
            <div style={{ border: "1px solid var(--border)", borderRadius: 6, overflow: "hidden" }}>
              <table className="tbl">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>SKU</th>
                    <th className="num">Stock</th>
                    <th className="num">Rate</th>
                  </tr>
                </thead>
                <tbody>
                  {parsedRows.slice(0, 5).map((r, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 600 }}>{r.name}</td>
                      <td className="muted">{r.sku || "—"}</td>
                      <td className="num">{r.stock || "—"}</td>
                      <td className="num">{money(r.rate, r.currency)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
