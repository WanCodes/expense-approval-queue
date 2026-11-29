import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { Expense } from "../types/expense";
import { formatCurrency } from "../utils/formatCurrency";
import { formatExpenseDateTime } from "../utils/formatExpenseDate";
import { ExpenseActions } from "./ExpenseActions";
import { StatusChip } from "./StatusChip";

interface ExpenseDataTableProps {
  expenses: Expense[];
  activeExpenseId: number | null;
  failedExpenseId: number | null;
  isDecisionPending: boolean;
  onApprove: (expenseId: number) => void;
  onReject: (expenseId: number) => void;
}

export function ExpenseDataTable({
  expenses,
  activeExpenseId,
  failedExpenseId,
  isDecisionPending,
  onApprove,
  onReject,
}: ExpenseDataTableProps) {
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
            <TableCell scope="col">Date & time</TableCell>
            <TableCell scope="col">Status</TableCell>
            <TableCell scope="col" align="right">
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {expenses.map((expense) => {
            const isSubmitting = activeExpenseId === expense.id;
            const displayDateTime = formatExpenseDateTime(expense.date);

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
                  {formatCurrency(expense.amount)}
                </TableCell>
                <TableCell>{expense.merchant}</TableCell>
                <TableCell>{expense.category}</TableCell>
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  <time dateTime={expense.date}>{displayDateTime}</time>
                </TableCell>
                <TableCell>
                  <StatusChip status={expense.status} />
                </TableCell>
                <TableCell align="right">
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
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
