export type ExpenseStatus = "pending" | "approved" | "rejected";

export type StatusFilter = ExpenseStatus | "all";

export const STATUS_FILTERS: StatusFilter[] = [
  "all",
  "pending",
  "approved",
  "rejected",
];

export function isStatusFilter(value: string): value is StatusFilter {
  return STATUS_FILTERS.includes(value as StatusFilter);
}

export interface Expense {
  id: number;
  amount: number;
  employee_name: string;
  status: ExpenseStatus;
  date: string;
  merchant: string;
  category: string;
}
