import {
  Box,
  LinearProgress,
  TablePagination,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import { useEffect } from "react";
import { useExpenses } from "../../hooks/useExpenses";
import {
  ExpenseSortField,
  ExpenseStatusFilter,
  PAGE_SIZE_OPTIONS,
  SortDirection,
  showsExpenseActions,
} from "../../types/expense";
import {
  PAGINATION_HEIGHT_PX,
  getResultsHeightPx,
} from "../../utils/layout";
import { ExpenseTable } from "../ExpenseTable";
import { ExpenseMobileSort } from "./ExpenseMobileSort";
import { ExpenseResultsSkeleton } from "./ExpenseResultsSkeleton";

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
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const { data, isLoading, isFetching, isFetched } = useExpenses({
    status,
    search,
    page,
    pageSize,
    sortBy,
    sortDir,
  });

  const expenses = data?.data ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;
  const showInitialLoading = isLoading && !isFetched;
  const showBackgroundLoading = isFetching && !showInitialLoading;
  const resultSummary =
    total === 1 ? "1 expense found" : `${total} expenses found`;
  const showActions = showsExpenseActions(status);
  const visibleRowCount = showInitialLoading
    ? pageSize
    : Math.min(expenses.length || 1, pageSize);
  const resultsHeight = getResultsHeightPx(visibleRowCount, isMobile);

  useEffect(() => {
    if (!data) {
      return;
    }

    // Empty result sets report totalPages=0; treat that as a single valid page.
    const maxPage = Math.max(totalPages, 1);
    if (page > maxPage) {
      onPageChange(maxPage);
    }
  }, [data, page, totalPages, onPageChange]);

  return (
    <Box
      id="expense-results"
      tabIndex={-1}
      aria-busy={showInitialLoading || showBackgroundLoading}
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
        {showInitialLoading
          ? "Loading expenses"
          : showBackgroundLoading
            ? "Updating expenses"
            : resultSummary}
      </Typography>

      {isMobile && (
        <ExpenseMobileSort
          sortBy={sortBy}
          sortDir={sortDir}
          onSortChange={onSortChange}
        />
      )}

      <Box
        sx={{
          minHeight: resultsHeight,
          ...(showInitialLoading
            ? { height: resultsHeight, overflow: "hidden" }
            : undefined),
          display: "flex",
          flexDirection: "column",
        }}
      >
        {showInitialLoading ? (
          <Box
            role="status"
            aria-live="polite"
            aria-busy="true"
            sx={{ height: "100%", overflow: "hidden" }}
          >
            <Typography sx={visuallyHidden}>Loading expenses…</Typography>
            <ExpenseResultsSkeleton
              pageSize={pageSize}
              showActions={showActions}
            />
          </Box>
        ) : (
          <Box sx={{ flex: 1, minHeight: resultsHeight }}>
            <ExpenseTable
              expenses={expenses}
              showActions={showActions}
              sortBy={sortBy}
              sortDir={sortDir}
              onSortChange={onSortChange}
            />
          </Box>
        )}
      </Box>

      <TablePagination
        component="div"
        count={total}
        page={total === 0 ? 0 : Math.max(0, page - 1)}
        onPageChange={(_event, nextPage) => onPageChange(nextPage + 1)}
        rowsPerPage={pageSize}
        onRowsPerPageChange={(event) => {
          onPageSizeChange(Number(event.target.value));
        }}
        rowsPerPageOptions={[...PAGE_SIZE_OPTIONS]}
        labelRowsPerPage="Rows"
        disabled={showInitialLoading}
        sx={{
          borderTop: 1,
          borderColor: "divider",
          mt: 1,
          minHeight: PAGINATION_HEIGHT_PX,
          ".MuiTablePagination-toolbar": {
            flexWrap: "wrap",
            justifyContent: { xs: "center", sm: "flex-end" },
            px: { xs: 0, sm: 2 },
            minHeight: PAGINATION_HEIGHT_PX,
          },
        }}
      />
    </Box>
  );
}
