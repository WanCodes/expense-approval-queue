import { Box, CircularProgress, LinearProgress, Typography } from "@mui/material";
import { StatusFilter } from "../types/expense";
import { useExpenses } from "../hooks/useExpenses";
import { ExpenseTable } from "./ExpenseTable";

interface ExpenseResultsProps {
  status: StatusFilter;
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

  if (showInitialLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          py: 4,
          justifyContent: "center",
        }}
        aria-busy="true"
      >
        <CircularProgress size={22} />
        <Typography color="text.secondary">Loading expenses…</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ position: "relative" }}>
      {showBackgroundLoading && (
        <LinearProgress
          sx={{
            position: "absolute",
            top: -16,
            left: -16,
            right: -16,
          }}
        />
      )}
      <ExpenseTable expenses={expenses} />
    </Box>
  );
}
