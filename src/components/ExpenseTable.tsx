import { Typography, useMediaQuery, useTheme } from "@mui/material";
import { memo, useCallback } from "react";
import { useUpdateExpenseStatus } from "../hooks/useUpdateExpenseStatus";
import { Expense, ExpenseSortField, SortDirection } from "../types/expense";
import { areExpensesEqual } from "../utils/areExpensesEqual";
import { ExpenseDataTable } from "./ExpenseDataTable";
import { ExpenseMobileList } from "./ExpenseMobileList";

interface ExpenseTableProps {
  expenses: Expense[];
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
      sx={{ py: 4 }}
    >
      No expenses match this filter.
    </Typography>
  );
}

export const ExpenseTable = memo(
  function ExpenseTable({
    expenses,
    sortBy,
    sortDir,
    onSortChange,
  }: ExpenseTableProps) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const { mutate, isPending, isError, variables } = useUpdateExpenseStatus();

    const activeExpenseId = isPending && variables ? variables.id : null;
    const failedExpenseId =
      isError && variables && !isPending ? variables.id : null;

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

    if (expenses.length === 0) {
      return <EmptyState />;
    }

    const actionProps = {
      expenses,
      activeExpenseId,
      failedExpenseId,
      isDecisionPending: isPending,
      onApprove: handleApprove,
      onReject: handleReject,
    };

    return isMobile ? (
      <ExpenseMobileList {...actionProps} />
    ) : (
      <ExpenseDataTable
        {...actionProps}
        sortBy={sortBy}
        sortDir={sortDir}
        onSortChange={onSortChange}
      />
    );
  },
  (prevProps, nextProps) =>
    areExpensesEqual(prevProps.expenses, nextProps.expenses) &&
    prevProps.sortBy === nextProps.sortBy &&
    prevProps.sortDir === nextProps.sortDir &&
    prevProps.onSortChange === nextProps.onSortChange
);
