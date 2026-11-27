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
} from "@mui/material";
import { memo } from "react";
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

function ExpenseListItem({ expense }: { expense: Expense }) {
  const { employee_name, amount, merchant, category, date, status } = expense;

  return (
    <Box sx={{ py: 2 }}>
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
        <Box sx={{ flexShrink: 0 }}>
          <ExpenseActions visible={status === "pending"} />
        </Box>
      </Stack>
    </Box>
  );
}

export const ExpenseTable = memo(
  function ExpenseTable({ expenses }: ExpenseTableProps) {
    if (expenses.length === 0) {
      return <EmptyState />;
    }

    return (
      <>
        <Stack
          divider={<Divider flexItem />}
          sx={{ display: { xs: "flex", md: "none" } }}
        >
          {expenses.map((expense) => (
            <ExpenseListItem key={expense.id} expense={expense} />
          ))}
        </Stack>

        <TableContainer sx={{ display: { xs: "none", md: "block" } }}>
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
              {expenses.map((expense) => (
                <TableRow key={expense.id} hover>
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
                    <ExpenseActions visible={expense.status === "pending"} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </>
    );
  },
  (prevProps, nextProps) =>
    areExpensesEqual(prevProps.expenses, nextProps.expenses)
);
