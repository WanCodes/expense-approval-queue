import { mockExpenses } from "../data/mockExpenses";
import { createPaginatedExpenses } from "../data/mockPaginatedExpenses";
import {
  Expense,
  ExpenseSortField,
  ExpenseStatus,
  SortDirection,
} from "../types/expense";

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
    default:
      return 0;
  }
}

/** Stateful fetch mock that updates list results after approve/reject. */
export function createExpenseApiMock(initialExpenses: Expense[] = mockExpenses) {
  let expenses = initialExpenses.map((expense) => ({ ...expense }));

  const fetchMock = jest.spyOn(global, "fetch").mockImplementation(
    async (input, init) => {
      const url = new URL(String(input), "http://localhost:4001");
      const method = init?.method ?? "GET";

      if (method === "PATCH") {
        const approveMatch = url.pathname.match(/\/api\/expenses\/(\d+)\/approve$/);
        if (approveMatch) {
          const id = Number(approveMatch[1]);
          expenses = expenses.map((expense) =>
            expense.id === id
              ? { ...expense, status: "approved" as ExpenseStatus }
              : expense
          );
          const updated = expenses.find((expense) => expense.id === id);
          return {
            ok: Boolean(updated),
            status: updated ? 200 : 404,
            json: async () => updated,
          } as Response;
        }

        const rejectMatch = url.pathname.match(/\/api\/expenses\/(\d+)\/reject$/);
        if (rejectMatch) {
          const id = Number(rejectMatch[1]);
          expenses = expenses.map((expense) =>
            expense.id === id
              ? { ...expense, status: "rejected" as ExpenseStatus }
              : expense
          );
          const updated = expenses.find((expense) => expense.id === id);
          return {
            ok: Boolean(updated),
            status: updated ? 200 : 404,
            json: async () => updated,
          } as Response;
        }
      }

      if (method === "GET" && url.pathname === "/api/expenses") {
        const status = url.searchParams.get("status");
        const search = (url.searchParams.get("search") ?? "").toLowerCase();
        const page = Number(url.searchParams.get("page") ?? "1");
        const pageSize = Number(url.searchParams.get("pageSize") ?? "10");
        const sortBy = (url.searchParams.get("sortBy") ??
          "date") as ExpenseSortField;
        const sortDir = (url.searchParams.get("sortDir") ??
          "desc") as SortDirection;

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

        return {
          ok: true,
          json: async () =>
            createPaginatedExpenses(pageItems, {
              page,
              pageSize,
              total: filtered.length,
              totalPages:
                filtered.length === 0
                  ? 0
                  : Math.ceil(filtered.length / pageSize),
              sortBy,
              sortDir,
            }),
        } as Response;
      }

      return {
        ok: false,
        status: 404,
        json: async () => ({ message: "Not found" }),
      } as Response;
    }
  );

  return {
    fetchMock,
    getExpenses: () => expenses,
  };
}
