import {
  Expense,
  ExpenseDecision,
  ExpenseSortField,
  FetchExpensesParams,
  PaginatedExpenses,
  SortDirection,
  isExpenseSortField,
  isSortDirection,
} from "../types/expense";

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL ?? "http://localhost:4001";

const EXPENSE_STATUSES = new Set(["pending", "approved", "rejected"]);

function isExpense(value: unknown): value is Expense {
  if (!value || typeof value !== "object") {
    return false;
  }

  const expense = value as Record<string, unknown>;
  return (
    typeof expense.id === "number" &&
    typeof expense.amount === "number" &&
    typeof expense.employee_name === "string" &&
    typeof expense.merchant === "string" &&
    typeof expense.category === "string" &&
    typeof expense.date === "string" &&
    typeof expense.status === "string" &&
    EXPENSE_STATUSES.has(expense.status)
  );
}

function parseExpense(value: unknown, context: string): Expense {
  if (!isExpense(value)) {
    throw new Error(`Invalid ${context} response`);
  }
  return value;
}

function parsePaginatedExpenses(value: unknown): PaginatedExpenses {
  if (!value || typeof value !== "object") {
    throw new Error("Invalid expenses response");
  }

  const payload = value as Record<string, unknown>;
  if (!Array.isArray(payload.data) || !payload.data.every(isExpense)) {
    throw new Error("Invalid expenses response");
  }

  const page = payload.page;
  const pageSize = payload.pageSize;
  const total = payload.total;
  const totalPages = payload.totalPages;
  const sortBy = payload.sortBy;
  const sortDir = payload.sortDir;

  if (
    typeof page !== "number" ||
    typeof pageSize !== "number" ||
    typeof total !== "number" ||
    typeof totalPages !== "number" ||
    typeof sortBy !== "string" ||
    !isExpenseSortField(sortBy) ||
    typeof sortDir !== "string" ||
    !isSortDirection(sortDir)
  ) {
    throw new Error("Invalid expenses response");
  }

  return {
    data: payload.data,
    page,
    pageSize,
    total,
    totalPages,
    sortBy: sortBy as ExpenseSortField,
    sortDir: sortDir as SortDirection,
  };
}

export async function fetchExpenses(
  params: FetchExpensesParams = {},
  signal?: AbortSignal
): Promise<PaginatedExpenses> {
  const {
    status = "all",
    search = "",
    page = 1,
    pageSize = 10,
    sortBy = "date",
    sortDir = "desc",
  } = params;

  const queryParams = new URLSearchParams();
  if (status !== "all") {
    queryParams.set("status", status);
  }
  if (search.trim()) {
    queryParams.set("search", search.trim());
  }
  queryParams.set("page", String(page));
  queryParams.set("pageSize", String(pageSize));
  queryParams.set("sortBy", sortBy);
  queryParams.set("sortDir", sortDir);

  const response = await fetch(
    `${API_BASE_URL}/api/expenses?${queryParams.toString()}`,
    { signal }
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch expenses (${response.status})`);
  }

  return parsePaginatedExpenses(await response.json());
}

async function updateExpenseStatus(
  id: number,
  status: ExpenseDecision,
  signal?: AbortSignal
): Promise<Expense> {
  const action = status === "approved" ? "approve" : "reject";
  const response = await fetch(`${API_BASE_URL}/api/expenses/${id}/${action}`, {
    method: "PATCH",
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to ${action} expense (${response.status})`);
  }

  return parseExpense(await response.json(), `${action} expense`);
}

export function approveExpense(
  id: number,
  signal?: AbortSignal
): Promise<Expense> {
  return updateExpenseStatus(id, "approved", signal);
}

export function rejectExpense(
  id: number,
  signal?: AbortSignal
): Promise<Expense> {
  return updateExpenseStatus(id, "rejected", signal);
}
