import { createClient, type RecordRow } from "#sp/client";

export type Row = Record<string, any> & { sourceId: string; rawJson: Record<string, any> };

export const client = createClient();

export async function pages<T>(read: (offset: number) => Promise<T[]>): Promise<T[]> {
  const rows: T[] = [];
  for (;;) {
    const page = await read(rows.length);
    rows.push(...page);
    if (page.length < 100) return rows;
  }
}

export function unpack(record: RecordRow): Row {
  const row = JSON.parse(record.payload);
  return {
    ...row, id: record.id, sourceId: record.sourceId, visibilityState: record.visibilityState,
    updatedAt: record.updatedAt, rawJson: row.rawJson ?? {},
  };
}

// A single render can mount several hooks reading the same resource. Only
// coalesce outstanding requests, leaving cache lifetime to React Query.
const pending = new Map<string, Promise<Row[]>>();
export function list(resource: string): Promise<Row[]> {
  const request = pending.get(resource);
  if (request) return request;
  const read = pages(offset => client.actions.listRecords({ resource, offset }))
    .then(rows => rows.map(unpack))
    .finally(() => { if (pending.get(resource) === read) pending.delete(resource); });
  pending.set(resource, read);
  return read;
}

export async function save(resource: string, sourceId: string, row: Row, visibilityState: number): Promise<Row> {
  const record = await client.actions.saveRecord({ resource, sourceId, payload: JSON.stringify(row), visibilityState });
  pending.clear();
  return unpack(record);
}
