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
import { Fragment, memo, useCallback, useState } from "react";
import { Expense } from "../types/expense";
import { areExpensesEqual } from "../utils/areExpensesEqual";
import { ExpenseActions } from "./ExpenseActions";
import { StatusChip } from "./StatusChip";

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
      component="li"
      aria-label={`${employee_name}, ${merchant}, ${category}, $${amount.toFixed(2)}, ${status}, ${date}`}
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
            {employee_name}
          </Typography>
          <Typography variant="body2" color="text.secondary" noWrap>
            {merchant} · {category}
          </Typography>
        </Box>
        <Typography
          variant="subtitle1"
          sx={{ fontWeight: 600, flexShrink: 0 }}
          aria-label={`Amount ${amount.toFixed(2)} dollars`}
        >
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
            <time dateTime={toIsoDate(date)}>{date}</time>
          </Typography>
        </Stack>
        <Box sx={{ flexShrink: 0 }}>
          <ExpenseActions
            expenseId={id}
            employeeName={employee_name}
            visible={status === "pending"}
            onSubmittingChange={onSubmittingChange}
          />
        </Box>
      </Stack>
    </Box>
  );
}

function toIsoDate(displayDate: string): string {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(displayDate);
  if (!match) {
    return displayDate;
  }
  const [, day, month, year] = match;
  return `${year}-${month}-${day}`;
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
        <Box
          component="ul"
          aria-label="Expense list"
          sx={{ m: 0, p: 0, listStyle: "none" }}
        >
          {expenses.map((expense, index) => (
            <Fragment key={expense.id}>
              {index > 0 && <Divider component="li" aria-hidden />}
              <ExpenseListItem
                expense={expense}
                isSubmitting={submittingId === expense.id}
                onSubmittingChange={handleSubmittingChange}
              />
            </Fragment>
          ))}
        </Box>
      );
    }

    return (
      <TableContainer>
        <Table aria-label="Expense approval table">
          <TableHead>
            <TableRow>
              <TableCell scope="col">Employee</TableCell>
              <TableCell scope="col" align="right">
                Amount
              </TableCell>
              <TableCell scope="col">Merchant</TableCell>
              <TableCell scope="col">Category</TableCell>
              <TableCell scope="col">Date</TableCell>
              <TableCell scope="col">Status</TableCell>
              <TableCell scope="col" align="right">
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {expenses.map((expense) => {
              const isSubmitting = submittingId === expense.id;

              return (
                <TableRow
                  key={expense.id}
                  hover={!isSubmitting}
                  aria-busy={isSubmitting}
                  sx={{
                    opacity: isSubmitting ? 0.65 : 1,
                    transition: "opacity 0.15s ease",
                  }}
                >
                  <TableCell scope="row">{expense.employee_name}</TableCell>
                  <TableCell align="right">
                    ${expense.amount.toFixed(2)}
                  </TableCell>
                  <TableCell>{expense.merchant}</TableCell>
                  <TableCell>{expense.category}</TableCell>
                  <TableCell>
                    <time dateTime={toIsoDate(expense.date)}>
                      {expense.date}
                    </time>
                  </TableCell>
                  <TableCell>
                    <StatusChip status={expense.status} />
                  </TableCell>
                  <TableCell align="right">
                    <ExpenseActions
                      expenseId={expense.id}
                      employeeName={expense.employee_name}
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
