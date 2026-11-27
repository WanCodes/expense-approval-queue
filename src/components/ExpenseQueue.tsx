import { Box, Container, Paper, Typography } from "@mui/material";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { useExpenseFilter } from "../hooks/useExpenseFilter";
import { AppErrorBoundary } from "./AppErrorBoundary";
import { ExpenseResults } from "./ExpenseResults";
import { ExpenseSearch } from "./ExpenseSearch";
import { StatusFilter } from "./StatusFilter";

export function ExpenseQueue() {
  const {
    statusFilter,
    setStatusFilter,
    searchInput,
    setSearchInput,
    search,
  } = useExpenseFilter();

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.100", py: { xs: 2, sm: 4 } }}>
      <Container maxWidth="md" sx={{ px: { xs: 1.5, sm: 3 } }}>
        <Paper sx={{ p: { xs: 2, sm: 3 }, position: "relative" }}>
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

          <QueryErrorResetBoundary>
            {({ reset }) => (
              <AppErrorBoundary
                key={`${statusFilter}:${search}`}
                onReset={reset}
              >
                <ExpenseResults status={statusFilter} search={search} />
              </AppErrorBoundary>
            )}
          </QueryErrorResetBoundary>
        </Paper>
      </Container>
    </Box>
  );
}
