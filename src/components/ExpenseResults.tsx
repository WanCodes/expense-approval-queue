import {
  Box,
  CircularProgress,
  LinearProgress,
  Typography,
} from "@mui/material";
import { visuallyHidden } from "@mui/utils";
import { useExpenses } from "../hooks/useExpenses";
import { ExpenseStatusFilter } from "../types/expense";
import { ExpenseTable } from "./ExpenseTable";

interface ExpenseResultsProps {
  status: ExpenseStatusFilter;
  search: string;
}

export function ExpenseResults({ status, search }: ExpenseResultsProps) {
  const {
    data: expenses = [],
    isLoading,
    isFetching,
    isFetched,
  } = useExpenses(status, search);

  const showInitialLoading = isLoading && !isFetched;
  const showBackgroundLoading = isFetching && !showInitialLoading;
  const resultSummary =
    expenses.length === 1
      ? "1 expense found"
      : `${expenses.length} expenses found`;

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

      <ExpenseTable expenses={expenses} />
    </Box>
  );
}
