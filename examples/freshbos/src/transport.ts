// Keep the upstream React Query contracts at the edge of the island. Only
// generated SpacePress actions and the private file bucket cross the network.
import { client, list } from "./bridge/store";
import { resources } from "./bridge/resources";
import { allFiles, upload } from "./bridge/files";
import { changeSettings, workspace } from "./bridge/workspace";
import { todayISO } from "./shared/business";

type Body = Record<string, any>;

async function notifications(method: string, body: Body) {
  const [{ settings, profile }, invoices] = await Promise.all([workspace(), list("invoices")]);
  const today = todayISO(profile.timezone);
  const seen = new Set<string>(settings.notifications?.ids ?? []);
  const data = invoices
    .filter(i => !i.visibilityState && i.status !== "draft" && i.dueDate && i.dueDate < today && Number(i.outstanding) > 0)
    .map(i => ({
      id: i.sourceId, title: `Invoice #${i.invoiceNumber} is overdue`,
      message: `${i.outstanding} ${i.currencyCode} outstanding`, createdAt: i.dueDate,
      linkUrl: `/invoices/${i.sourceId}`, read: seen.has(i.sourceId),
    }));
  if (method === "POST") {
    for (const id of body.all ? data.map(n => n.id) : body.ids) seen.add(id);
    return changeSettings("notifications", { ids: [...seen] });
  }
  return { data };
}

async function dispatch(url: URL, method: string, body: Body) {
  const [, , area, key, id, operation, action] = url.pathname.split("/").map(decodeURIComponent);
  const params = url.searchParams;
  switch (area) {
    case "auth":
      if (key === "session") return (await workspace()).session;
      break;
    case "team-members":
      return { data: [(await workspace()).session.user] };
    case "setup":
      if (method === "POST") await changeSettings("business", body.business, true);
      return (await workspace()).session;
    case "settings": {
      if (method === "PUT") return changeSettings(key, body);
      const { settings } = await workspace();
      return key ? settings[key] ?? {} : settings;
    }
    case "business-profile":
      return (await workspace()).profile;
    case "notifications":
      return notifications(method, body);
    case "reports": {
      const [{ runReport }, { reportSnapshot }] = await Promise.all([
        import("./bridge/reports/reports"), import("./bridge/reports/data"),
      ]);
      return runReport(await reportSnapshot(key), key, Object.fromEntries(params));
    }
    case "files":
      if (method === "GET") return { data: await allFiles() };
      if (key === "upload" && body instanceof FormData) {
        const data = await upload(body);
        const expense = body.get("entitySourceId");
        if (body.get("entityType") === "expense" && expense) {
          await resources("expenses", String(expense), "PUT", params, {
            receiptFileSourceId: data.sourceId, receiptFilename: data.originalFilename, receiptMediaType: data.mediaType,
          });
        }
        return { data };
      }
      break;
    case "expenses":
      return resources("expenses", key, method, params, body, "expenseDetail");
    case "resources":
      if (operation === "actions" && action === "send_by_email" && (key === "invoices" || key === "estimates")) {
        const email = await client.actions.emailDocument({
          resource: key, sourceId: id, to: body.to, subject: body.subject, message: body.message,
        });
        return { ok: true, email };
      }
      return resources(key, id, method, params, body, action);
    case "estimates":
    case "invoices":
      if (id === "share-link") return client.actions.shareDocument({ resource: area, sourceId: key });
      break;
    case "public":
      if (operation === "accept" && key === "estimates" && method === "POST") {
        return client.actions.acceptEstimate({ token: id, signer: body.signerName });
      }
      if (!operation && method === "GET") {
        const { document, resource, ...rest } = JSON.parse(await client.actions.readDocument({ token: id }));
        if (key === resource) return { data: { ...rest, [resource === "invoices" ? "invoice" : "estimate"]: document } };
      }
  }
  throw Object.assign(new Error("This operation is unavailable on this site."), { status: 404 });
}

export async function freshbosFetch(path: string, init: RequestInit = {}): Promise<Response> {
  if (!path.startsWith("/api/")) return fetch(path, init);
  try {
    const body = typeof init.body === "string" ? JSON.parse(init.body) : init.body ?? {};
    const result = await dispatch(new URL(path, window.location.origin), init.method ?? "GET", body);
    return Response.json(result);
  } catch (error) {
    const problem = error as { status?: number; message?: string; detail?: string };
    const status = problem.status && problem.status >= 400 && problem.status < 600 ? problem.status : 400;
    return Response.json({ error: problem.detail || problem.message || "Request failed" }, {
      status: path === "/api/auth/session" && status === 403 ? 401 : status,
    });
  }
}
