import { EMPTY_BUSINESS_PROFILE, type BusinessProfile } from "../shared/business";
import { setFormatDefaults } from "../client/lib/format";
import { client } from "./store";
import { loadFile } from "./files";

const modules = {
  dashboard: true, clients: true, estimates: true, invoices: true, payments: true,
  expenses: true, bills: true, vendors: true, projects: true, timeTracking: true,
  accounting: true, reports: true, itemsAndServices: true, settings: true,
};

export type Settings = Record<string, Record<string, any>>;
async function readWorkspace() {
  const { sections, user } = await client.actions.workspace({});
  const settings: Settings = Object.fromEntries(sections.map(row => [row.section, JSON.parse(row.payload)]));
  const b = settings.business ?? {};
  const finance = settings.finance ?? {};
  const profile: BusinessProfile = {
    ...EMPTY_BUSINESS_PROFILE, ...b, currency: b.baseCurrency || b.currency || "USD",
    taxNumber: finance.taxNumber ?? b.taxNumber ?? "", phone: b.businessPhone ?? b.phone ?? "",
    locale: b.locale || "en-US", timezone: b.timezone || "UTC",
    logoUrl: b.logoFileSourceId ? await loadFile(b.logoFileSourceId) : "",
  };
  setFormatDefaults(profile);
  const session = {
    authenticated: true, needsSetup: !settings.business,
    user: { ...user, fullName: user.name, sourceId: String(user.id), role: "owner", roleLabel: "Owner" },
    business: { id: "1", name: profile.name },
    permissions: { role: "owner", roleLabel: "Owner", modules, capabilities: {} },
  };
  return { settings, session, profile };
}

let pending: ReturnType<typeof readWorkspace> | undefined;
export function workspace() {
  return pending ??= readWorkspace().finally(() => { pending = undefined; });
}

export async function changeSettings(section: string, patch: Record<string, unknown>, setup = false) {
  if (section !== "business" && section !== "finance" && section !== "brand" && section !== "notifications" && section !== "expenseDuplicates") {
    throw new Error("This setting is managed by WordPress.");
  }
  const { settings } = await workspace();
  const data = { ...settings[section], ...patch };
  await client.actions.saveSection({ section, payload: JSON.stringify(data), setup });
  pending = undefined;
  return { ok: true, data };
}
