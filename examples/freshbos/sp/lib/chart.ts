// Freshbos starter chart shared by WordPress validation and the account picker.
export const DEFAULT_CHART_OF_ACCOUNTS: Array<{ number: string; name: string; type: string }> = [
  { number: "1000", name: "Cash", type: "asset" },
  { number: "1200", name: "Accounts Receivable", type: "asset" },
  { number: "1500", name: "Equipment", type: "asset" },
  { number: "2000", name: "Accounts Payable", type: "liability" },
  { number: "2200", name: "Sales Taxes Payable", type: "liability" },
  { number: "2300", name: "Client Credits", type: "liability" },
  { number: "3000", name: "Owner's Equity", type: "equity" },
  { number: "3900", name: "Retained Earnings", type: "equity" },
  { number: "4000", name: "Sales", type: "income" },
  { number: "4900", name: "Other Income", type: "income" },
  { number: "5000", name: "Cost of Goods Sold", type: "expense" },
  { number: "6000", name: "Operating Expenses", type: "expense" },
];
