export type ExpenseStatus = "pending" | "approved" | "rejected";

export type ExpenseDecision = Extract<ExpenseStatus, "approved" | "rejected">;

export type ExpenseStatusFilter = ExpenseStatus | "all";

export const STATUS_FILTERS: ExpenseStatusFilter[] = [
  "all",
  "pending",
  "approved",
  "rejected",
];

export function isExpenseStatusFilter(
  value: string
): value is ExpenseStatusFilter {
  return STATUS_FILTERS.includes(value as ExpenseStatusFilter);
}

export function getStatusFilterLabel(filter: ExpenseStatusFilter): string {
  if (filter === "all") {
    return "All";
  }

  return filter.charAt(0).toUpperCase() + filter.slice(1);
}

/** Expense amounts from the API are in British pounds (GBP). */
export const EXPENSE_CURRENCY = "GBP" as const;

export interface Expense {
  id: number;
  /** Amount in British pounds (GBP). */
  amount: number;
  employee_name: string;
  status: ExpenseStatus;
  /** ISO 8601 UTC timestamp from the API, e.g. `2026-01-20T09:15:00.000Z`. */
  date: string;
  merchant: string;
  category: string;
}
