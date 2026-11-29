import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  DEFAULT_PAGE_SIZE,
  ExpenseSortField,
  ExpenseStatusFilter,
  PAGE_SIZE_OPTIONS,
  SortDirection,
  isExpenseSortField,
  isExpenseStatusFilter,
  isSortDirection,
} from "../types/expense";

const SEARCH_DEBOUNCE_MS = 300;

function parsePage(value: string | null): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1;
}

function parsePageSize(value: string | null): number {
  const parsed = Number(value);
  if (
    Number.isInteger(parsed) &&
    (PAGE_SIZE_OPTIONS as readonly number[]).includes(parsed)
  ) {
    return parsed;
  }
  return DEFAULT_PAGE_SIZE;
}

export function useExpenseFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const statusParam = searchParams.get("status");
  const searchParam = searchParams.get("search") ?? "";
  const sortByParam = searchParams.get("sortBy");
  const sortDirParam = searchParams.get("sortDir");

  const statusFilter: ExpenseStatusFilter =
    statusParam && isExpenseStatusFilter(statusParam) ? statusParam : "all";
  const page = parsePage(searchParams.get("page"));
  const pageSize = parsePageSize(searchParams.get("pageSize"));
  const sortBy: ExpenseSortField =
    sortByParam && isExpenseSortField(sortByParam) ? sortByParam : "date";
  const sortDir: SortDirection =
    sortDirParam && isSortDirection(sortDirParam) ? sortDirParam : "desc";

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
      nextParams.delete("page");
      setSearchParams(nextParams);
    }, SEARCH_DEBOUNCE_MS);

    return () => window.clearTimeout(timeoutId);
  }, [searchInput, searchParam, searchParams, setSearchParams]);

  const updateParams = (mutate: (params: URLSearchParams) => void) => {
    const nextParams = new URLSearchParams(searchParams);
    mutate(nextParams);
    setSearchParams(nextParams);
  };

  const setStatusFilter = (value: ExpenseStatusFilter) => {
    updateParams((nextParams) => {
      if (value === "all") {
        nextParams.delete("status");
      } else {
        nextParams.set("status", value);
      }
      nextParams.delete("page");
    });
  };

  const setPage = (value: number) => {
    updateParams((nextParams) => {
      if (value <= 1) {
        nextParams.delete("page");
      } else {
        nextParams.set("page", String(value));
      }
    });
  };

  const setPageSize = (value: number) => {
    updateParams((nextParams) => {
      if (value === DEFAULT_PAGE_SIZE) {
        nextParams.delete("pageSize");
      } else {
        nextParams.set("pageSize", String(value));
      }
      nextParams.delete("page");
    });
  };

  const setSort = (field: ExpenseSortField, direction: SortDirection) => {
    updateParams((nextParams) => {
      if (field === "date") {
        nextParams.delete("sortBy");
      } else {
        nextParams.set("sortBy", field);
      }

      if (direction === "desc") {
        nextParams.delete("sortDir");
      } else {
        nextParams.set("sortDir", direction);
      }

      nextParams.delete("page");
    });
  };

  return {
    statusFilter,
    setStatusFilter,
    searchInput,
    setSearchInput,
    search: searchParam.trim(),
    page,
    setPage,
    pageSize,
    setPageSize,
    sortBy,
    sortDir,
    setSort,
  };
}
