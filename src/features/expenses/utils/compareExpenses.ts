import { Expense, ExpenseSortField } from "../types/expense";

/** Shared field comparator for expense sorting (used by the API mock). */
export function compareExpenses(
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
