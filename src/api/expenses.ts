import {
  Expense,
  ExpenseDecision,
  FetchExpensesParams,
  PaginatedExpenses,
} from "../types/expense";

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL ?? "http://localhost:4001";

export async function fetchExpenses(
  params: FetchExpensesParams = {}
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
    `${API_BASE_URL}/api/expenses?${queryParams.toString()}`
  );

  if (!response.ok) {
    throw new Error(`Failed to fetch expenses (${response.status})`);
  }

  return response.json();
}

async function updateExpenseStatus(
  id: number,
  status: ExpenseDecision
): Promise<Expense> {
  const action = status === "approved" ? "approve" : "reject";
  const response = await fetch(`${API_BASE_URL}/api/expenses/${id}/${action}`, {
    method: "PATCH",
  });

  if (!response.ok) {
    throw new Error(`Failed to ${action} expense (${response.status})`);
  }

  return response.json();
}

export function approveExpense(id: number): Promise<Expense> {
  return updateExpenseStatus(id, "approved");
}

export function rejectExpense(id: number): Promise<Expense> {
  return updateExpenseStatus(id, "rejected");
}
