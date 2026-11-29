import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchExpenses } from "../api/expenses";
import { ExpenseStatusFilter } from "../types/expense";

export function useExpenses(
  status: ExpenseStatusFilter = "all",
  search = ""
) {
  return useQuery({
    queryKey: ["expenses", status, search],
    queryFn: () => fetchExpenses(status, search),
    placeholderData: keepPreviousData,
    throwOnError: true,
  });
}
