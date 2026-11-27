import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo, useRef } from "react";
import { fetchExpenses } from "../api/expenses";
import { Expense, StatusFilter } from "../types/expense";
import { areExpensesEqual } from "../utils/areExpensesEqual";

export function useExpenses(status: StatusFilter = "all", search = "") {
  const query = useQuery({
    queryKey: ["expenses", status, search],
    queryFn: () => fetchExpenses(status, search),
    placeholderData: keepPreviousData,
    throwOnError: true,
  });

  const stableDataRef = useRef<Expense[] | undefined>(query.data);

  const data = useMemo(() => {
    if (!query.data) {
      stableDataRef.current = query.data;
      return query.data;
    }

    if (
      stableDataRef.current &&
      areExpensesEqual(stableDataRef.current, query.data)
    ) {
      return stableDataRef.current;
    }

    stableDataRef.current = query.data;
    return query.data;
  }, [query.data]);

  return {
    ...query,
    data,
  };
}
