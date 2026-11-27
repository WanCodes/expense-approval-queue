import { Expense, ExpenseStatus, StatusFilter } from "../types/expense";

const API_BASE_URL = "http://localhost:4001";

export async function fetchExpenses(
  status: StatusFilter = "all",
  search = ""
): Promise<Expense[]> {
  const params = new URLSearchParams();
  if (status !== "all") {
    params.set("status", status);
  }
  if (search.trim()) {
    params.set("search", search.trim());
  }

  const query = params.toString();
  const url = query
    ? `${API_BASE_URL}/api/expenses?${query}`
    : `${API_BASE_URL}/api/expenses`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Failed to fetch expenses (${response.status})`);
  }

  return response.json();
}

async function updateExpenseStatus(
  id: number,
  status: Extract<ExpenseStatus, "approved" | "rejected">
): Promise<Expense> {
  const response = await fetch(
    `${API_BASE_URL}/api/expenses/${id}/${status === "approved" ? "approve" : "reject"}`,
    { method: "PATCH" }
  );

  if (!response.ok) {
    throw new Error(`Failed to ${status === "approved" ? "approve" : "reject"} expense (${response.status})`);
  }

  return response.json();
}

export function approveExpense(id: number): Promise<Expense> {
  return updateExpenseStatus(id, "approved");
}

export function rejectExpense(id: number): Promise<Expense> {
  return updateExpenseStatus(id, "rejected");
}
