import { Expense } from "../types/expense";

export type ExpenseSortField =
  | "employee_name"
  | "amount"
  | "merchant"
  | "category"
  | "date"
  | "status";

export type SortDirection = "asc" | "desc";

function compareExpenses(
  a: Expense,
  b: Expense,
  field: ExpenseSortField
): number {
  switch (field) {
    case "amount":
      return a.amount - b.amount;
    case "date":
      return new Date(a.date).getTime() - new Date(b.date).getTime();
    case "employee_name":
    case "merchant":
    case "category":
    case "status":
      return a[field].localeCompare(b[field], "en-GB", { sensitivity: "base" });
    default: {
      const _exhaustive: never = field;
      return _exhaustive;
    }
  }
}

export function sortExpenses(
  expenses: Expense[],
  field: ExpenseSortField,
  direction: SortDirection
): Expense[] {
  const sorted = [...expenses].sort((a, b) => compareExpenses(a, b, field));
  return direction === "asc" ? sorted : sorted.reverse();
}
