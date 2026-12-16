// Adapted from wesbos/freshbos src/server/repositories/resources.ts (MIT).
export type ListResourcesOptions = {
  includeArchived?: boolean;
  includeDeleted?: boolean;
  visibilityState?: number | string | null;
  status?: string | null;
  clientSourceId?: string | null;
  projectSourceId?: string | null;
  invoiceSourceId?: string | null;
  currencyCode?: string | null;
  /** Only rows whose primary date (date / createDate / startedAt / issueDate) is on or after this YYYY-MM-DD. */
  from?: string | null;
  /** Only rows whose primary date is on or before this YYYY-MM-DD. */
  to?: string | null;
  /** Page size. When omitted every matching row is returned (backwards compatible). */
  limit?: number | null;
  /** Rows to skip before the page starts. */
  offset?: number | null;
};

function matchesVisibility(
  visState: number | null | undefined,
  opts?: ListResourcesOptions,
  activeFlag?: boolean | null,
): boolean {
  const effectiveVis =
    visState !== undefined && visState !== null
      ? Number(visState)
      : activeFlag === false
        ? 2
        : 0;

  if (opts?.visibilityState !== undefined && opts?.visibilityState !== null && opts?.visibilityState !== "") {
    const v = String(opts.visibilityState).toLowerCase();
    if (v === "all") return true;
    if (v === "archived" || v === "2") return effectiveVis === 2;
    if (v === "deleted" || v === "1") return effectiveVis === 1;
    if (v === "active" || v === "0") return effectiveVis === 0;
  }

  if (opts?.includeDeleted && opts?.includeArchived) return true;
  if (opts?.includeArchived) return effectiveVis !== 1;
  if (opts?.includeDeleted) return effectiveVis !== 2;
  return effectiveVis !== 1 && effectiveVis !== 2;
}

function matchesQuery(row: Record<string, unknown>, query?: string): boolean {
  if (!query || !query.trim()) return true;
  const q = query.trim().toLowerCase();
  const searchableKeys = [
    "sourceId",
    "organization",
    "firstName",
    "lastName",
    "email",
    "phone",
    "busPhone",
    "mobPhone",
    "invoiceNumber",
    "estimateNumber",
    "creditNumber",
    "billNumber",
    "profileNumber",
    "sourceNumber",
    "description",
    "notes",
    "note",
    "terms",
    "poNumber",
    "vendor",
    "name",
    "accountName",
    "accountNumber",
    "subAccountName",
    "subAccountNumber",
    "title",
    "category",
    "categoryName",
    "sourceName",
    "sku",
    "type",
    "status",
    "displayStatus",
    "v3Status",
    "uiStatus",
    "paymentStatus",
    "amount",
    "currencyCode",
    "institutionName",
    "merchant",
    "originalFilename",
    "toEmail",
    "subject",
  ];
  for (const key of searchableKeys) {
    const val = row[key];
    if (val !== undefined && val !== null && String(val).toLowerCase().includes(q)) {
      return true;
    }
  }
  return false;
}

function applyCommonFilters<T extends Record<string, unknown>>(
  rows: T[],
  query?: string,
  opts?: ListResourcesOptions,
): T[] {
  return rows.filter((row) => {
    const vis = row.visibilityState as number | null | undefined;
    const active = row.active as boolean | null | undefined;
    if (!matchesVisibility(vis, opts, active)) return false;

    if (opts?.clientSourceId && String(row.clientSourceId ?? "") !== String(opts.clientSourceId)) {
      return false;
    }
    if (opts?.projectSourceId && String(row.projectSourceId ?? "") !== String(opts.projectSourceId)) {
      return false;
    }
    if (opts?.invoiceSourceId && String(row.invoiceSourceId ?? "") !== String(opts.invoiceSourceId)) {
      return false;
    }
    if (opts?.currencyCode && String(row.currencyCode ?? "").toUpperCase() !== String(opts.currencyCode).toUpperCase()) {
      return false;
    }
    if (opts?.status && opts.status !== "all") {
      const target = opts.status.toLowerCase();
      const candidates = [
        row.status,
        row.v3Status,
        row.displayStatus,
        row.uiStatus,
        row.paymentStatus,
        row.billedStatus,
      ]
        .filter(Boolean)
        .map((s) => String(s).toLowerCase());
      if (!candidates.includes(target)) return false;
    }
    return matchesQuery(row, query);
  });
}

/** Primary calendar date of a listed row, used by the from/to filters. */
function rowDate(row: Record<string, unknown>): string | null {
  for (const key of ["date", "createDate", "startedAt", "startDate", "issueDate", "userEnteredDate"]) {
    const v = row[key];
    if (typeof v === "string" && v.length >= 10) return v.slice(0, 10);
  }
  return null;
}

export function filterResources<T extends Record<string, unknown>>(
  rows: T[],
  params: URLSearchParams,
): T[] {
  const opts: ListResourcesOptions = {
    includeArchived: params.get("includeArchived") === "true",
    includeDeleted: params.get("includeDeleted") === "true",
    visibilityState: params.get("visibilityState") ?? params.get("vis_state"),
    status: params.get("status"),
    clientSourceId: params.get("clientSourceId") ?? params.get("clientid"),
    projectSourceId: params.get("projectSourceId") ?? params.get("projectid"),
    invoiceSourceId: params.get("invoiceSourceId") ?? params.get("invoiceid"),
    currencyCode: params.get("currency") ?? params.get("currencyCode"),
    from: params.get("from"),
    to: params.get("to"),
    limit: params.has("limit") ? Number(params.get("limit")) : undefined,
    offset: Number(params.get("offset")),
  };
  let out = applyCommonFilters(rows, params.get("q") ?? undefined, opts);
  const from = opts?.from?.slice(0, 10);
  const to = opts?.to?.slice(0, 10);
  if (from || to) {
    out = out.filter((r) => {
      const d = rowDate(r);
      if (!d) return false;
      return (!from || d >= from) && (!to || d <= to);
    });
  }
  const offset = Math.max(0, Math.floor(Number(opts?.offset ?? 0)) || 0);
  const limit = opts?.limit != null ? Math.max(0, Math.floor(Number(opts.limit)) || 0) : undefined;
  if (offset || limit !== undefined) out = out.slice(offset, limit !== undefined ? offset + limit : undefined);
  return out;
}
