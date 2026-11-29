import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchExpenses } from "../api/expenses";
import { FetchExpensesParams } from "../types/expense";

export function useExpenses(params: FetchExpensesParams) {
  return useQuery({
    queryKey: ["expenses", params],
    queryFn: () => fetchExpenses(params),
    placeholderData: keepPreviousData,
    throwOnError: true,
  });
}
