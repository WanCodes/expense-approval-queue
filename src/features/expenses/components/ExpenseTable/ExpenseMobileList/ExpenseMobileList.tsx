import { Box, Stack, Typography } from "@mui/material";
import { Expense } from "../../../types/expense";
import { formatCurrency } from "../../../utils/formatCurrency";
import { formatExpenseDateTime } from "../../../utils/formatExpenseDate";
import { MOBILE_LIST_ITEM_HEIGHT_PX } from "../../../utils/layout";
import { EllipsisText } from "../../../../../shared/components/EllipsisText";
import { ExpenseActions } from "../ExpenseActions";
import { StatusChip } from "../../StatusChip";

interface ExpenseMobileListProps {
  expenses: Expense[];
  showActions: boolean;
  activeExpenseId: number | null;
  isDecisionPending: boolean;
  onApprove: (expenseId: number) => void;
  onReject: (expenseId: number) => void;
}

export function ExpenseMobileList({
  expenses,
  showActions,
  activeExpenseId,
  isDecisionPending,
  onApprove,
  onReject,
}: ExpenseMobileListProps) {
  return (
    <Box
      component="ul"
      aria-label="Expense list"
      sx={{ m: 0, p: 0, listStyle: "none", height: "100%" }}
    >
      {expenses.map((expense, index) => {
        const isSubmitting = activeExpenseId === expense.id;
        const displayDateTime = formatExpenseDateTime(expense.date);
        const merchantCategory = `${expense.merchant} · ${expense.category}`;
        const isLast = index === expenses.length - 1;

        return (
          <Box
            key={expense.id}
            component="li"
            aria-label={`${expense.employee_name}, ${expense.merchant}, ${expense.category}, ${formatCurrency(expense.amount)}, ${expense.status}, ${displayDateTime}`}
            aria-busy={isSubmitting}
            sx={{
              py: 1.5,
              px: 0,
              height: MOBILE_LIST_ITEM_HEIGHT_PX,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 1,
              borderBottom: isLast ? 0 : 1,
              borderColor: "divider",
              opacity: isSubmitting ? 0.65 : 1,
              transition: "opacity 0.15s ease",
              listStyle: "none",
              overflow: "hidden",
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "flex-start",
                justifyContent: "space-between",
                gap: 1,
                minWidth: 0,
              }}
            >
              <Box sx={{ minWidth: 0, flex: 1 }}>
                <Typography
                  component="h2"
                  variant="subtitle1"
                  sx={{ fontWeight: 600, minWidth: 0, lineHeight: 1.3 }}
                >
                  <EllipsisText text={expense.employee_name} />
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ minWidth: 0, lineHeight: 1.3 }}
                >
                  <EllipsisText text={merchantCategory} />
                </Typography>
              </Box>
              <Typography
                variant="subtitle1"
                sx={{ fontWeight: 600, flexShrink: 0, lineHeight: 1.3 }}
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
                minWidth: 0,
              }}
            >
              <Stack
                direction="row"
                sx={{ alignItems: "center", gap: 1, minWidth: 0, flex: 1 }}
              >
                <StatusChip status={expense.status} />
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    <EllipsisText
                      text={displayDateTime}
                      component="time"
                      dateTime={expense.date}
                    />
                  </Typography>
                </Box>
              </Stack>
              {showActions && (
                <Box sx={{ flexShrink: 0 }}>
                  <ExpenseActions
                    employeeName={expense.employee_name}
                    status={expense.status}
                    isSubmitting={isSubmitting}
                    disabled={isDecisionPending}
                    onApprove={() => onApprove(expense.id)}
                    onReject={() => onReject(expense.id)}
                  />
                </Box>
              )}
            </Stack>
          </Box>
        );
      })}
    </Box>
  );
}
