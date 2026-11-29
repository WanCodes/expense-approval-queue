import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ExpenseStatusFilter,
  isExpenseStatusFilter,
} from "../types/expense";

const SEARCH_DEBOUNCE_MS = 300;

export function useExpenseFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const statusParam = searchParams.get("status");
  const searchParam = searchParams.get("search") ?? "";

  const statusFilter: ExpenseStatusFilter =
    statusParam && isExpenseStatusFilter(statusParam) ? statusParam : "all";

  const [searchInput, setSearchInput] = useState(searchParam);

  useEffect(() => {
    setSearchInput(searchParam);
  }, [searchParam]);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const nextSearch = searchInput.trim();
      if (nextSearch === searchParam) {
        return;
      }

      const nextParams = new URLSearchParams(searchParams);
      if (nextSearch) {
        nextParams.set("search", nextSearch);
      } else {
        nextParams.delete("search");
      }
      setSearchParams(nextParams);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [searchInput, searchParam, searchParams, setSearchParams]);

  const setStatusFilter = (value: ExpenseStatusFilter) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value === "all") {
      nextParams.delete("status");
    } else {
      nextParams.set("status", value);
    }
    setSearchParams(nextParams);
  };

  return {
    statusFilter,
    setStatusFilter,
    searchInput,
    setSearchInput,
    search: searchParam.trim(),
  };
}
