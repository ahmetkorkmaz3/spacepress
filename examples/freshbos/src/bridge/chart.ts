import { defaultCurrency } from "../client/lib/format";
import type { Row } from "./store";
import { DEFAULT_CHART_OF_ACCOUNTS } from "../../sp/lib/chart";

export { DEFAULT_CHART_OF_ACCOUNTS };

export function chart(): Row[] {
  return DEFAULT_CHART_OF_ACCOUNTS.map(({ name, number, type }) => ({
    sourceId: `default-${number}`, accountNumber: number, name, accountName: name,
    title: name, accountType: type, balance: "0.00", currencyCode: defaultCurrency(),
    custom: false, subAccountsJson: [],
    rawJson: { id: `default-${number}`, account_name: name, account_number: number, account_type: type, seeded: true },
  }));
}
