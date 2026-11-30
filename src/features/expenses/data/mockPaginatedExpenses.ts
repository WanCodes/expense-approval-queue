import { Expense, PaginatedExpenses } from "../types/expense";
import { mockExpenses } from "./mockExpenses";

export function createPaginatedExpenses(
  data: Expense[] = mockExpenses,
  overrides: Partial<PaginatedExpenses> = {}
): PaginatedExpenses {
  const pageSize = overrides.pageSize ?? 10;
  const total = overrides.total ?? data.length;

  return {
    data,
    page: 1,
    pageSize,
    total,
    totalPages: total === 0 ? 0 : Math.ceil(total / pageSize),
    sortBy: "date",
    sortDir: "desc",
    ...overrides,
  };
}
