import { Expense } from "../types/expense";

export function areExpensesEqual(a: Expense[], b: Expense[]): boolean {
  if (a === b) {
    return true;
  }

  if (a.length !== b.length) {
    return false;
  }

  return a.every((expense, index) => {
    const other = b[index];
    if (!other) {
      return false;
    }

    return (
      expense.id === other.id &&
      expense.amount === other.amount &&
      expense.employee_name === other.employee_name &&
      expense.merchant === other.merchant &&
      expense.category === other.category &&
      expense.status === other.status &&
      expense.date === other.date
    );
  });
}
