export interface Transaction {
  id: string;
  description: string;
  amount: number;
  type: "credit" | "debit";
  date: string;
}

export type FilterType = "all" | "credit" | "debit";

export interface SummaryTotals {
  inflow: number;
  outflow: number;
  balance: number;
}

export interface ExportFormat {
  format: "csv" | "xlsx";
}
