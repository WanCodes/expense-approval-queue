import {
  Box,
  CircularProgress,
  LinearProgress,
  TablePagination,
  Typography,
} from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import { useCallback } from "react";
import { useExpenses } from "../hooks/useExpenses";
import {
  ExpenseSortField,
  ExpenseStatusFilter,
  PAGE_SIZE_OPTIONS,
  SortDirection,
} from "../types/expense";
import { ExpenseTable } from "./ExpenseTable";

interface ExpenseResultsProps {
  status: ExpenseStatusFilter;
  search: string;
  page: number;
  pageSize: number;
  sortBy: ExpenseSortField;
  sortDir: SortDirection;
  onPageChange: (page: number) => void;
  onPageSizeChange: (pageSize: number) => void;
  onSortChange: (field: ExpenseSortField, direction: SortDirection) => void;
}

export function ExpenseResults({
  status,
  search,
  page,
  pageSize,
  sortBy,
  sortDir,
  onPageChange,
  onPageSizeChange,
  onSortChange,
}: ExpenseResultsProps) {
  const {
    data,
    isLoading,
    isFetching,
    isFetched,
  } = useExpenses({
    status,
    search,
    page,
    pageSize,
    sortBy,
    sortDir,
  });

  const expenses = data?.data ?? [];
  const total = data?.total ?? 0;
  const showInitialLoading = isLoading && !isFetched;
  const showBackgroundLoading = isFetching && !showInitialLoading;
  const resultSummary =
    total === 1 ? "1 expense found" : `${total} expenses found`;

  const handleSortChange = useCallback(
    (field: ExpenseSortField, direction: SortDirection) => {
      onSortChange(field, direction);
    },
    [onSortChange]
  );

  if (showInitialLoading) {
    return (
      <Box
        id="expense-results"
        role="status"
        aria-live="polite"
        aria-busy="true"
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          py: 4,
          justifyContent: "center",
        }}
      >
        <CircularProgress size={22} aria-label="Loading expenses" />
        <Typography color="text.secondary">Loading expenses…</Typography>
      </Box>
    );
  }

  return (
    <Box
      id="expense-results"
      tabIndex={-1}
      aria-busy={showBackgroundLoading}
      sx={{ position: "relative", outline: "none" }}
    >
      {showBackgroundLoading && (
        <LinearProgress
          aria-label="Updating expenses"
          sx={{
            position: "absolute",
            top: -16,
            left: -16,
            right: -16,
          }}
        />
      )}

      <Typography component="p" sx={visuallyHidden} aria-live="polite">
        {showBackgroundLoading ? "Updating expenses" : resultSummary}
      </Typography>

      <ExpenseTable
        expenses={expenses}
        sortBy={sortBy}
        sortDir={sortDir}
        onSortChange={handleSortChange}
      />

      {total > 0 && (
        <TablePagination
          component="div"
          count={total}
          page={Math.max(0, page - 1)}
          onPageChange={(_event, nextPage) => onPageChange(nextPage + 1)}
          rowsPerPage={pageSize}
          onRowsPerPageChange={(event) => {
            onPageSizeChange(Number(event.target.value));
          }}
          rowsPerPageOptions={[...PAGE_SIZE_OPTIONS]}
          labelRowsPerPage="Rows"
          sx={{
            borderTop: 1,
            borderColor: "divider",
            mt: 1,
            ".MuiTablePagination-toolbar": {
              flexWrap: "wrap",
              justifyContent: { xs: "center", sm: "flex-end" },
              px: { xs: 0, sm: 2 },
            },
          }}
        />
      )}
    </Box>
  );
}
