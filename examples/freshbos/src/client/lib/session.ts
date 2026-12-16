import { freshbosFetch as fetch } from "../../transport";
// Client session: the single source of truth for "who is signed in" in the browser.
// Built only from GET /api/auth/session (HttpOnly cookie auth). Never falls back to
// hardcoded users, businesses or permissions, and never stores tokens in localStorage.
import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ensureOk } from "./api";

export type SessionPermissions = {
  role?: string;
  roleLabel?: string;
  level?: number;
  modules: Record<string, boolean>;
  capabilities: Record<string, boolean>;
};

export type SessionUser = {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  name: string;
  email: string;
  role: string;
  initials: string;
  phone: string;
  timezone: string;
};

export type SessionBusiness = { id: string; name: string };

export type SessionState = {
  authenticated: boolean;
  needsSetup: boolean;
  user: SessionUser | null;
  business: SessionBusiness | null;
  permissions: SessionPermissions;
};

export const NO_PERMISSIONS: SessionPermissions = { modules: {}, capabilities: {} };

/** The browser's own timezone; used as a neutral default, never a hardcoded city. */
export function browserTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

export function computeInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function str(v: unknown): string {
  return typeof v === "string" ? v : typeof v === "number" ? String(v) : "";
}

function normalizeUser(raw: unknown, fallbackRole: string): SessionUser | null {
  if (!raw || typeof raw !== "object") return null;
  const u = raw as Record<string, unknown>;
  const email = str(u.email);
  const firstName = str(u.firstName ?? u.first_name);
  const lastName = str(u.lastName ?? u.last_name);
  const name = str(u.fullName ?? u.name) || `${firstName} ${lastName}`.trim() || email;
  const id = str(u.id ?? u.sourceId ?? u.userSourceId);
  if (!id && !email) return null;
  return {
    id,
    username: str(u.username),
    firstName,
    lastName,
    name,
    email,
    role: str(u.roleLabel ?? u.role) || fallbackRole,
    initials: computeInitials(name),
    phone: str(u.phone),
    timezone: str(u.timezone) || browserTimezone(),
  };
}

function normalizePermissions(raw: unknown): SessionPermissions {
  if (!raw || typeof raw !== "object") return NO_PERMISSIONS;
  const p = raw as Record<string, unknown>;
  const bools = (v: unknown): Record<string, boolean> => {
    if (!v || typeof v !== "object") return {};
    return Object.fromEntries(Object.entries(v as Record<string, unknown>).map(([k, b]) => [k, b === true]));
  };
  return {
    role: str(p.role) || undefined,
    roleLabel: str(p.roleLabel ?? p.label) || undefined,
    level: typeof p.level === "number" ? p.level : undefined,
    modules: bools(p.modules),
    capabilities: bools(p.capabilities),
  };
}

function normalizeBusiness(raw: unknown): SessionBusiness | null {
  if (!raw || typeof raw !== "object") return null;
  const b = raw as Record<string, unknown>;
  const name = str(b.name).trim();
  if (!name) return null;
  return { id: str(b.id ?? b.sourceId), name };
}

export async function fetchSession(): Promise<SessionState> {
  const res = await fetch("/api/auth/session", { credentials: "same-origin" });
  if (res.status === 401 || res.status === 403) {
    return { authenticated: false, needsSetup: false, user: null, business: null, permissions: NO_PERMISSIONS };
  }
  await ensureOk(res);
  const data = (await res.json()) as Record<string, unknown>;
  const authenticated = data.authenticated === true;
  const needsSetup = data.needsSetup === true;
  const permissions = authenticated ? normalizePermissions(data.permissions) : NO_PERMISSIONS;
  const user = authenticated ? normalizeUser(data.user ?? data.currentUser, permissions.roleLabel ?? "") : null;
  return {
    authenticated: authenticated && user !== null,
    needsSetup,
    user,
    business: authenticated ? normalizeBusiness(data.business ?? data.activeBusiness) : null,
    permissions,
  };
}

export const SESSION_QUERY_KEY = ["auth-session"] as const;

export function useSession() {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: SESSION_QUERY_KEY,
    queryFn: fetchSession,
    staleTime: 60_000,
    retry: 1,
    // AuthGate renders its own "Can't reach the server" screen; don't also toast.
    meta: { silentError: true },
  });

  // Any API call that comes back 401 (see ensureOk) means the cookie expired: re-check the session.
  useEffect(() => {
    const onUnauthorized = () => {
      void queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEY });
    };
    window.addEventListener("freshbos:unauthorized", onUnauthorized);
    return () => window.removeEventListener("freshbos:unauthorized", onUnauthorized);
  }, [queryClient]);

  const refreshSession = async () => {
    await queryClient.invalidateQueries({ queryKey: SESSION_QUERY_KEY });
  };

  return {
    isLoading: query.isLoading,
    error: query.error,
    retry: () => query.refetch(),
    state: query.data ?? null,
    refreshSession,
  };
}

export type SessionHandle = ReturnType<typeof useSession>;
