import {
  Box,
  Divider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { memo, useCallback, useState } from "react";
import { Expense } from "../types/expense";
import { areExpensesEqual } from "../utils/areExpensesEqual";
import { ExpenseActions } from "./ExpenseActions";
import { StatusChip } from "./StatusChip";

interface ExpenseTableProps {
  expenses: Expense[];
}

function EmptyState() {
  return (
    <Typography align="center" color="text.secondary" sx={{ py: 4 }}>
      No expenses match this filter.
    </Typography>
  );
}

function ExpenseListItem({
  expense,
  isSubmitting,
  onSubmittingChange,
}: {
  expense: Expense;
  isSubmitting: boolean;
  onSubmittingChange: (expenseId: number | null) => void;
}) {
  const { id, employee_name, amount, merchant, category, date, status } =
    expense;

  return (
    <Box
      sx={{
        py: 2,
        opacity: isSubmitting ? 0.65 : 1,
        pointerEvents: isSubmitting ? "none" : "auto",
        transition: "opacity 0.15s ease",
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
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }} noWrap>
            {employee_name}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            {merchant} · {category}
          </Typography>
        </Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, flexShrink: 0 }}>
          ${amount.toFixed(2)}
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
          <StatusChip status={status} />
          <Typography variant="body2" color="text.secondary">
            {date}
          </Typography>
        </Stack>
        <Box sx={{ flexShrink: 0, pointerEvents: "auto" }}>
          <ExpenseActions
            expenseId={id}
            visible={status === "pending"}
            onSubmittingChange={onSubmittingChange}
          />
        </Box>
      </Stack>
    </Box>
  );
}

export const ExpenseTable = memo(
  function ExpenseTable({ expenses }: ExpenseTableProps) {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));
    const [submittingId, setSubmittingId] = useState<number | null>(null);

    const handleSubmittingChange = useCallback((expenseId: number | null) => {
      setSubmittingId(expenseId);
    }, []);

    if (expenses.length === 0) {
      return <EmptyState />;
    }

    if (isMobile) {
      return (
        <Stack divider={<Divider flexItem />}>
          {expenses.map((expense) => (
            <ExpenseListItem
              key={expense.id}
              expense={expense}
              isSubmitting={submittingId === expense.id}
              onSubmittingChange={handleSubmittingChange}
            />
          ))}
        </Stack>
      );
    }

    return (
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Employee</TableCell>
              <TableCell align="right">Amount</TableCell>
              <TableCell>Merchant</TableCell>
              <TableCell>Category</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {expenses.map((expense) => {
              const isSubmitting = submittingId === expense.id;

              return (
                <TableRow
                  key={expense.id}
                  hover={!isSubmitting}
                  sx={{
                    opacity: isSubmitting ? 0.65 : 1,
                    transition: "opacity 0.15s ease",
                  }}
                >
                  <TableCell>{expense.employee_name}</TableCell>
                  <TableCell align="right">
                    ${expense.amount.toFixed(2)}
                  </TableCell>
                  <TableCell>{expense.merchant}</TableCell>
                  <TableCell>{expense.category}</TableCell>
                  <TableCell>{expense.date}</TableCell>
                  <TableCell>
                    <StatusChip status={expense.status} />
                  </TableCell>
                  <TableCell align="right">
                    <ExpenseActions
                      expenseId={expense.id}
                      visible={expense.status === "pending"}
                      onSubmittingChange={handleSubmittingChange}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    );
  },
  (prevProps, nextProps) =>
    areExpensesEqual(prevProps.expenses, nextProps.expenses)
);
