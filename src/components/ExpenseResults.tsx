import {
  Box,
  LinearProgress,
  TablePagination,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import { useCallback } from "react";
import { useExpenses } from "../hooks/useExpenses";
import {
  ExpenseSortField,
  ExpenseStatusFilter,
  PAGE_SIZE_OPTIONS,
  SortDirection,
  showsExpenseActions,
} from "../types/expense";
import {
  PAGINATION_HEIGHT_PX,
  getResultsHeightPx,
} from "../utils/layout";
import { ExpenseResultsSkeleton } from "./ExpenseResultsSkeleton";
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
  const showInitialLoading = isLoading && !isFetched;
  const showBackgroundLoading = isFetching && !showInitialLoading;
  const resultSummary =
    total === 1 ? "1 expense found" : `${total} expenses found`;
  const resultsHeight = getResultsHeightPx(pageSize, isMobile);
  const showActions = showsExpenseActions(status);

  const handleSortChange = useCallback(
    (field: ExpenseSortField, direction: SortDirection) => {
      onSortChange(field, direction);
    },
    [onSortChange]
  );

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

      <Box
        sx={{
          height: resultsHeight,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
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
          <Box sx={{ height: "100%", overflow: "hidden" }}>
            <ExpenseTable
              expenses={expenses}
              showActions={showActions}
              sortBy={sortBy}
              sortDir={sortDir}
              onSortChange={handleSortChange}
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
