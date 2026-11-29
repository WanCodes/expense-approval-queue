import {
  Alert,
  Box,
  Snackbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { memo, useCallback, useEffect, useState } from "react";
import { useUpdateExpenseStatus } from "../hooks/useUpdateExpenseStatus";
import { Expense, ExpenseSortField, SortDirection } from "../types/expense";
import { areExpensesEqual } from "../utils/areExpensesEqual";
import { ExpenseDataTable } from "./ExpenseDataTable";
import { ExpenseMobileList } from "./ExpenseMobileList";

const ERROR_TOAST_MS = 4000;
const ERROR_TOAST_MESSAGE = "Something went wrong";

interface ExpenseTableProps {
  expenses: Expense[];
  showActions?: boolean;
  sortBy: ExpenseSortField;
  sortDir: SortDirection;
  onSortChange: (field: ExpenseSortField, direction: SortDirection) => void;
}

function EmptyState() {
  return (
    <Typography
      component="p"
      role="status"
      align="center"
      color="text.secondary"
      sx={{
        py: 4,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        minHeight: "inherit",
      }}
    >
      No expenses match this filter.
    </Typography>
  );
}

export const ExpenseTable = memo(
  function ExpenseTable({
    expenses,
    showActions = true,
    sortBy,
    sortDir,
    onSortChange,
  }: ExpenseTableProps) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const { mutate, isPending, isError, variables, reset } =
      useUpdateExpenseStatus();
    const [toastOpen, setToastOpen] = useState(false);

    const activeExpenseId = isPending && variables ? variables.id : null;

    useEffect(() => {
      if (isError) {
        setToastOpen(true);
      }
    }, [isError]);

    const handleToastClose = (_event?: unknown, reason?: string) => {
      if (reason === "clickaway") {
        return;
      }
      setToastOpen(false);
      reset();
    };

    const handleApprove = useCallback(
      (expenseId: number) => {
        mutate({ id: expenseId, status: "approved" });
      },
      [mutate]
    );

    const handleReject = useCallback(
      (expenseId: number) => {
        mutate({ id: expenseId, status: "rejected" });
      },
      [mutate]
    );

    const actionProps = {
      expenses,
      showActions,
      activeExpenseId,
      isDecisionPending: isPending,
      onApprove: handleApprove,
      onReject: handleReject,
    };

    return (
      <Box sx={{ height: "100%" }}>
        {expenses.length === 0 ? (
          <EmptyState />
        ) : isMobile ? (
          <ExpenseMobileList {...actionProps} />
        ) : (
          <ExpenseDataTable
            {...actionProps}
            sortBy={sortBy}
            sortDir={sortDir}
            onSortChange={onSortChange}
          />
        )}

        <Snackbar
          open={toastOpen}
          autoHideDuration={ERROR_TOAST_MS}
          onClose={handleToastClose}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            severity="error"
            variant="filled"
            onClose={handleToastClose}
            sx={{ width: "100%" }}
          >
            {ERROR_TOAST_MESSAGE}
          </Alert>
        </Snackbar>
      </Box>
    );
  },
  (prevProps, nextProps) =>
    areExpensesEqual(prevProps.expenses, nextProps.expenses) &&
    prevProps.showActions === nextProps.showActions &&
    prevProps.sortBy === nextProps.sortBy &&
    prevProps.sortDir === nextProps.sortDir &&
    prevProps.onSortChange === nextProps.onSortChange
);
