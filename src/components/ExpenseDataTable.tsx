import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import { Expense, ExpenseSortField, SortDirection } from "../types/expense";
import { formatCurrency } from "../utils/formatCurrency";
import { formatExpenseDateTime } from "../utils/formatExpenseDate";
import { ExpenseActions } from "./ExpenseActions";
import { StatusChip } from "./StatusChip";

interface ExpenseDataTableProps {
  expenses: Expense[];
  sortBy: ExpenseSortField;
  sortDir: SortDirection;
  onSortChange: (field: ExpenseSortField, direction: SortDirection) => void;
  activeExpenseId: number | null;
  failedExpenseId: number | null;
  isDecisionPending: boolean;
  onApprove: (expenseId: number) => void;
  onReject: (expenseId: number) => void;
}

interface SortableColumn {
  field: ExpenseSortField;
  label: string;
  align?: "right";
}

const SORTABLE_COLUMNS: SortableColumn[] = [
  { field: "employee_name", label: "Employee" },
  { field: "amount", label: "Amount", align: "right" },
  { field: "merchant", label: "Merchant" },
  { field: "category", label: "Category" },
  { field: "date", label: "Date & time" },
  { field: "status", label: "Status" },
];

export function ExpenseDataTable({
  expenses,
  sortBy,
  sortDir,
  onSortChange,
  activeExpenseId,
  failedExpenseId,
  isDecisionPending,
  onApprove,
  onReject,
}: ExpenseDataTableProps) {
  const handleSort = (field: ExpenseSortField) => {
    if (sortBy === field) {
      onSortChange(field, sortDir === "asc" ? "desc" : "asc");
      return;
    }

    onSortChange(
      field,
      field === "date" || field === "amount" ? "desc" : "asc"
    );
  };

  return (
    <TableContainer>
      <Table aria-label="Expense approval table">
        <TableHead>
          <TableRow>
            {SORTABLE_COLUMNS.map(({ field, label, align }) => (
              <TableCell
                key={field}
                scope="col"
                align={align}
                sortDirection={sortBy === field ? sortDir : false}
              >
                <TableSortLabel
                  active={sortBy === field}
                  direction={sortBy === field ? sortDir : "asc"}
                  onClick={() => handleSort(field)}
                >
                  {label}
                </TableSortLabel>
              </TableCell>
            ))}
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
