import { Box, Divider, Stack, Typography } from "@mui/material";
import { Fragment } from "react";
import { Expense } from "../types/expense";
import { formatCurrency } from "../utils/formatCurrency";
import { formatExpenseDateTime } from "../utils/formatExpenseDate";
import { ExpenseActions } from "./ExpenseActions";
import { StatusChip } from "./StatusChip";

interface ExpenseMobileListProps {
  expenses: Expense[];
  activeExpenseId: number | null;
  failedExpenseId: number | null;
  isDecisionPending: boolean;
  onApprove: (expenseId: number) => void;
  onReject: (expenseId: number) => void;
}

export function ExpenseMobileList({
  expenses,
  activeExpenseId,
  failedExpenseId,
  isDecisionPending,
  onApprove,
  onReject,
}: ExpenseMobileListProps) {
  return (
    <Box
      component="ul"
      aria-label="Expense list"
      sx={{ m: 0, p: 0, listStyle: "none" }}
    >
      {expenses.map((expense, index) => {
        const isSubmitting = activeExpenseId === expense.id;
        const displayDateTime = formatExpenseDateTime(expense.date);

        return (
          <Fragment key={expense.id}>
            {index > 0 && <Divider component="li" aria-hidden />}
            <Box
              component="li"
              aria-label={`${expense.employee_name}, ${expense.merchant}, ${expense.category}, ${formatCurrency(expense.amount)}, ${expense.status}, ${displayDateTime}`}
              aria-busy={isSubmitting}
              sx={{
                py: 2,
                opacity: isSubmitting ? 0.65 : 1,
                transition: "opacity 0.15s ease",
                listStyle: "none",
              }}
            >
              <Stack
                direction="row"
                sx={{
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: 1,
                  mb: 1,
                }}
              >
                <Box sx={{ minWidth: 0 }}>
                  <Typography
                    component="h2"
                    variant="subtitle1"
                    sx={{ fontWeight: 600 }}
                    noWrap
                  >
                    {expense.employee_name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {expense.merchant} · {expense.category}
                  </Typography>
                </Box>
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 600, flexShrink: 0 }}
                  aria-label={`Amount ${formatCurrency(expense.amount)}`}
                >
                  {formatCurrency(expense.amount)}
                </Typography>
              </Stack>

              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 1,
                }}
              >
                <Stack
                  direction="row"
                  sx={{ alignItems: "center", gap: 1, minWidth: 0 }}
                >
                  <StatusChip status={expense.status} />
                  <Typography variant="body2" color="text.secondary">
                    <time dateTime={expense.date}>{displayDateTime}</time>
                  </Typography>
                </Stack>
                <Box sx={{ flexShrink: 0 }}>
                  <ExpenseActions
                    expenseId={expense.id}
                    employeeName={expense.employee_name}
                    status={expense.status}
                    isSubmitting={isSubmitting}
                    hasFailed={failedExpenseId === expense.id}
                    disabled={isDecisionPending}
                    onApprove={() => onApprove(expense.id)}
                    onReject={() => onReject(expense.id)}
                  />
                </Box>
              </Stack>
            </Box>
          </Fragment>
        );
      })}
    </Box>
  );
}
