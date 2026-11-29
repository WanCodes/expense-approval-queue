import { Typography, useMediaQuery, useTheme } from "@mui/material";
import { memo, useCallback } from "react";
import { useUpdateExpenseStatus } from "../hooks/useUpdateExpenseStatus";
import { Expense } from "../types/expense";
import { areExpensesEqual } from "../utils/areExpensesEqual";
import { ExpenseDataTable } from "./ExpenseDataTable";
import { ExpenseMobileList } from "./ExpenseMobileList";

interface ExpenseTableProps {
  expenses: Expense[];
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
  function ExpenseTable({ expenses }: ExpenseTableProps) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const { mutate, isPending, isError, variables } = useUpdateExpenseStatus();

    const activeExpenseId =
      isPending && variables ? variables.id : null;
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

    const sharedProps = {
      expenses,
      activeExpenseId,
      failedExpenseId,
      isDecisionPending: isPending,
      onApprove: handleApprove,
      onReject: handleReject,
    };

    return isMobile ? (
      <ExpenseMobileList {...sharedProps} />
    ) : (
      <ExpenseDataTable {...sharedProps} />
    );
  },
  (prevProps, nextProps) =>
    areExpensesEqual(prevProps.expenses, nextProps.expenses)
);
