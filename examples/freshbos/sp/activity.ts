import { f, query, table } from "spacepress";
import { db } from "spacepress/server";

// Only the mutations that made the change can append to the audit trail.
export const activity = table({
  event: f.text().max(48),
  entity: f.text().max(128),
  actor: f.text().max(250),
}, {
  agents: false,
  access: { read: "admin", create: false, update: false, delete: false },
  api: { list: false, get: false, create: false, update: false, delete: false },
});

export async function recordActivity(event: string, entity: string, actor: string) {
  await db.system.activity.create({ event, entity, actor });
}

export const recentActivity = query({ access: "admin", agents: false }, async ({ db }) =>
  await db.activity.list({ orderBy: { id: "desc" }, limit: 200 }),
);
