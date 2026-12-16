import { query } from "spacepress";
import { adminScreen, adminWidget } from "spacepress/admin";
import { formatMinor, snapshot } from "./lib/balances";

export const recentInvoices = query({ access: "admin" }, async ({ db }) => {
  const invoices = await db.records.list({
    where: { resource: "invoices", visibilityState: 0 },
    orderBy: { id: "desc" }, limit: 50,
  });
  return {
    rows: invoices.map(row => {
      const invoice = snapshot(row.payload);
      const currency = row.currencyCode ?? "";
      const due = Math.max(0, row.amountMinor - row.paidMinor);
      return {
        id: row.id, number: String(invoice.invoiceNumber ?? row.sourceId),
        status: String(invoice.status ?? "draft"), dueDate: String(invoice.dueDate ?? ""),
        total: `${formatMinor(row.amountMinor)} ${currency}`,
        outstanding: `${formatMinor(due)} ${currency}`,
      };
    }),
  };
});

export const invoiceRegister = adminScreen({
  title: "Recent invoices",
  access: "admin",
  view: {
    action: recentInvoices, items: "rows", id: "id",
    fields: {
      number: { label: "Invoice" }, status: { label: "Status" }, dueDate: { label: "Due date" },
      total: { label: "Total" }, outstanding: { label: "Outstanding" },
    },
    layout: { type: "table", titleField: "number", fields: ["status", "dueDate", "total", "outstanding"] },
  },
});

export const bookCounts = query({ access: "admin" }, async ({ db }) => ({
  clients: await db.records.count({ where: { resource: "clients", visibilityState: 0 } }),
  invoices: await db.records.count({ where: { resource: "invoices", visibilityState: 0 } }),
  expenses: await db.records.count({ where: { resource: "expenses", visibilityState: 0 } }),
}));

export const freshbosSummary = adminWidget({
  title: "Freshbos", description: "Active records, excluding archived and deleted entries.",
  access: "admin", action: bookCounts, display: "metrics",
  metrics: [
    { id: "clients", label: "Clients", path: "clients" },
    { id: "invoices", label: "Invoices", path: "invoices" },
    { id: "expenses", label: "Expenses", path: "expenses" },
  ],
  width: 2, height: 1,
  link: { label: "Recent invoices", to: "/screens/invoice-register" },
});
