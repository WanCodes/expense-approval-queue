import { Box, Container, Link, Paper, Typography } from "@mui/material";
import { QueryErrorResetBoundary } from "@tanstack/react-query";
import { useExpenseFilter } from "./hooks/useExpenseFilter";
import { AppErrorBoundary } from "../../shared/components/AppErrorBoundary";
import { ExpenseResults } from "./components/ExpenseResults";
import { ExpenseSearch } from "./components/ExpenseSearch";
import { StatusFilter } from "./components/StatusFilter";

export function ExpenseQueue() {
  const {
    statusFilter,
    setStatusFilter,
    searchInput,
    setSearchInput,
    search,
    page,
    setPage,
    pageSize,
    setPageSize,
    sortBy,
    sortDir,
    setSort,
  } = useExpenseFilter();

  return (
    <Box
      component="main"
      sx={{ minHeight: "100vh", bgcolor: "background.default", py: { xs: 2, sm: 4 } }}
    >
      <Link
        href="#expense-results"
        sx={{
          position: "absolute",
          left: -9999,
          top: "auto",
          width: 1,
          height: 1,
          overflow: "hidden",
          zIndex: 1000,
          bgcolor: "background.paper",
          color: "primary.main",
          px: 2,
          py: 1,
          "&:focus": {
            left: 16,
            top: 16,
            width: "auto",
            height: "auto",
            overflow: "visible",
          },
        }}
      >
        Skip to expense results
      </Link>

      <Container maxWidth="md" sx={{ px: { xs: 1.5, sm: 3 } }}>
        <Paper
          component="section"
          aria-labelledby="expense-queue-heading"
          sx={{ p: { xs: 2, sm: 3 }, position: "relative" }}
        >
          <Typography
            id="expense-queue-heading"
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
            component="form"
            role="search"
            aria-label="Filter expenses"
            onSubmit={(event) => event.preventDefault()}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "flex-start" },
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
                resetKeys={[statusFilter, search, page, pageSize, sortBy, sortDir]}
                onReset={reset}
              >
                <ExpenseResults
                  status={statusFilter}
                  search={search}
                  page={page}
                  pageSize={pageSize}
                  sortBy={sortBy}
                  sortDir={sortDir}
                  onPageChange={setPage}
                  onPageSizeChange={setPageSize}
                  onSortChange={setSort}
                />
              </AppErrorBoundary>
            )}
          </QueryErrorResetBoundary>
        </Paper>
      </Container>
    </Box>
  );
}
