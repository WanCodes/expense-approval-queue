export type ExpenseStatus = "pending" | "approved" | "rejected";

export type ExpenseDecision = Extract<ExpenseStatus, "approved" | "rejected">;

export type ExpenseStatusFilter = ExpenseStatus | "all";

export type ExpenseSortField =
  | "employee_name"
  | "amount"
  | "merchant"
  | "category"
  | "date"
  | "status";

export type SortDirection = "asc" | "desc";

export const STATUS_FILTERS: ExpenseStatusFilter[] = [
  "all",
  "pending",
  "approved",
  "rejected",
];

export const EXPENSE_SORT_FIELDS: ExpenseSortField[] = [
  "employee_name",
  "amount",
  "merchant",
  "category",
  "date",
  "status",
];

export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50] as const;

export function isExpenseStatusFilter(
  value: string
): value is ExpenseStatusFilter {
  return STATUS_FILTERS.includes(value as ExpenseStatusFilter);
}

export function isExpenseSortField(value: string): value is ExpenseSortField {
  return EXPENSE_SORT_FIELDS.includes(value as ExpenseSortField);
}

export function isSortDirection(value: string): value is SortDirection {
  return value === "asc" || value === "desc";
}

export function getStatusFilterLabel(filter: ExpenseStatusFilter): string {
  if (filter === "all") {
    return "All";
  }

  return filter.charAt(0).toUpperCase() + filter.slice(1);
}

/** Approve/reject actions only apply when pending expenses can appear. */
export function showsExpenseActions(filter: ExpenseStatusFilter): boolean {
  return filter === "all" || filter === "pending";
}

export function getExpenseSortFieldLabel(field: ExpenseSortField): string {
  switch (field) {
    case "employee_name":
      return "Employee";
    case "amount":
      return "Amount";
    case "merchant":
      return "Merchant";
    case "category":
      return "Category";
    case "date":
      return "Date & time";
    case "status":
      return "Status";
  }
}

export function getDefaultSortDirection(field: ExpenseSortField): SortDirection {
  return field === "date" || field === "amount" ? "desc" : "asc";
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

export interface PaginatedExpenses {
  data: Expense[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  sortBy: ExpenseSortField;
  sortDir: SortDirection;
}

export interface FetchExpensesParams {
  status?: ExpenseStatusFilter;
  search?: string;
  page?: number;
  pageSize?: number;
  sortBy?: ExpenseSortField;
  sortDir?: SortDirection;
}
