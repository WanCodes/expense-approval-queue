import { Box, Button, Container, Paper, Typography } from "@mui/material";
import { useExpenseFilter } from "../hooks/useExpenseFilter";
import { useExpenses } from "../hooks/useExpenses";
import { ExpenseSearch } from "./ExpenseSearch";
import { ExpenseTable } from "./ExpenseTable";
import { StatusFilter } from "./StatusFilter";

export function ExpenseQueue() {
  const {
    statusFilter,
    setStatusFilter,
    searchInput,
    setSearchInput,
    search,
  } = useExpenseFilter();
  const {
    data: expenses = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useExpenses(statusFilter, search);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.100", py: { xs: 2, sm: 4 } }}>
      <Container maxWidth="md" sx={{ px: { xs: 1.5, sm: 3 } }}>
        <Paper sx={{ p: { xs: 2, sm: 3 } }}>
          <Typography
            variant="h5"
            component="h1"
            sx={{
              fontWeight: 600,
              fontSize: { xs: "1.25rem", sm: "1.5rem" },
              mb: 2,
            }}
          >
            Expense Approval Queue
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
              gap: 2,
              mb: 3,
            }}
          >
            <ExpenseSearch value={searchInput} onChange={setSearchInput} />
            <StatusFilter value={statusFilter} onChange={setStatusFilter} />
          </Box>

          {isLoading && (
            <Typography color="text.secondary">Loading expenses…</Typography>
          )}
          {isError && (
            <Box
              sx={{
                display: "flex",
                flexDirection: { xs: "column", sm: "row" },
                alignItems: { xs: "stretch", sm: "center" },
                gap: 2,
              }}
            >
              <Typography color="error">
                {error instanceof Error
                  ? error.message
                  : "Failed to load expenses"}
              </Typography>
              <Button
                variant="outlined"
                size="small"
                onClick={() => refetch()}
                disabled={isFetching}
                sx={{ alignSelf: { xs: "flex-start", sm: "auto" } }}
              >
                {isFetching ? "Retrying…" : "Retry"}
              </Button>
            </Box>
          )}
          {!isLoading && !isError && <ExpenseTable expenses={expenses} />}
        </Paper>
      </Container>
    </Box>
  );
}
