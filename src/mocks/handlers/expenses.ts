import { http, HttpResponse, delay } from "msw";
import { createPaginatedExpenses } from "../../features/expenses/data/mockPaginatedExpenses";
import {
  Expense,
  ExpenseSortField,
  ExpenseStatus,
  SortDirection,
  isExpenseSortField,
  isSortDirection,
} from "../../features/expenses/types/expense";
import { compareExpenses } from "../../features/expenses/utils/compareExpenses";
import { buildMixedExpenses } from "../factories/expenseFactory";

const API_ORIGIN = "http://localhost:4001";

function parseListQuery(url: URL) {
  const status = url.searchParams.get("status");
  const search = (url.searchParams.get("search") ?? "").toLowerCase();
  const page = Number(url.searchParams.get("page") ?? "1");
  const pageSize = Number(url.searchParams.get("pageSize") ?? "10");
  const sortByParam = url.searchParams.get("sortBy") ?? "date";
  const sortDirParam = url.searchParams.get("sortDir") ?? "desc";
  const sortBy: ExpenseSortField = isExpenseSortField(sortByParam)
    ? sortByParam
    : "date";
  const sortDir: SortDirection = isSortDirection(sortDirParam)
    ? sortDirParam
    : "desc";

  return { status, search, page, pageSize, sortBy, sortDir };
}

/** Stateful MSW handlers so Storybook approve/reject flows feel real. */
export function createExpenseHandlers(
  initialExpenses: Expense[] = buildMixedExpenses(12)
) {
  let expenses = initialExpenses.map((expense) => ({ ...expense }));

  return [
    http.get(`${API_ORIGIN}/api/expenses`, async ({ request }) => {
      await delay(200);
      const url = new URL(request.url);
      const { status, search, page, pageSize, sortBy, sortDir } =
        parseListQuery(url);

      let filtered = [...expenses];

      if (status && status !== "all") {
        filtered = filtered.filter((expense) => expense.status === status);
      }

      if (search) {
        filtered = filtered.filter(
          (expense) =>
            expense.employee_name.toLowerCase().includes(search) ||
            expense.merchant.toLowerCase().includes(search)
        );
      }

      filtered.sort((a, b) => {
        const result = compareExpenses(a, b, sortBy);
        return sortDir === "asc" ? result : -result;
      });

      const start = (page - 1) * pageSize;
      const pageItems = filtered.slice(start, start + pageSize);

      return HttpResponse.json(
        createPaginatedExpenses(pageItems, {
          page,
          pageSize,
          total: filtered.length,
          totalPages:
            filtered.length === 0 ? 0 : Math.ceil(filtered.length / pageSize),
          sortBy,
          sortDir,
        })
      );
    }),

    http.patch(`${API_ORIGIN}/api/expenses/:id/approve`, async ({ params }) => {
      await delay(300);
      const id = Number(params.id);
      const updated = expenses.find((expense) => expense.id === id);

      if (!updated) {
        return HttpResponse.json({ message: "Not found" }, { status: 404 });
      }

      const next: Expense = { ...updated, status: "approved" as ExpenseStatus };
      expenses = expenses.map((expense) =>
        expense.id === id ? next : expense
      );
      return HttpResponse.json(next);
    }),

    http.patch(`${API_ORIGIN}/api/expenses/:id/reject`, async ({ params }) => {
      await delay(300);
      const id = Number(params.id);
      const updated = expenses.find((expense) => expense.id === id);

      if (!updated) {
        return HttpResponse.json({ message: "Not found" }, { status: 404 });
      }

      const next: Expense = { ...updated, status: "rejected" as ExpenseStatus };
      expenses = expenses.map((expense) =>
        expense.id === id ? next : expense
      );
      return HttpResponse.json(next);
    }),
  ];
}

export const expenseHandlers = createExpenseHandlers();
