import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
} from "@mui/material";
import { useMemo, useState } from "react";
import { Expense } from "../types/expense";
import { formatCurrency } from "../utils/formatCurrency";
import { formatExpenseDateTime } from "../utils/formatExpenseDate";
import {
  ExpenseSortField,
  SortDirection,
  sortExpenses,
} from "../utils/sortExpenses";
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
  activeExpenseId,
  failedExpenseId,
  isDecisionPending,
  onApprove,
  onReject,
}: ExpenseDataTableProps) {
  const [orderBy, setOrderBy] = useState<ExpenseSortField>("date");
  const [order, setOrder] = useState<SortDirection>("desc");

  const sortedExpenses = useMemo(
    () => sortExpenses(expenses, orderBy, order),
    [expenses, orderBy, order]
  );

  const handleSort = (field: ExpenseSortField) => {
    if (orderBy === field) {
      setOrder((current) => (current === "asc" ? "desc" : "asc"));
      return;
    }

    setOrderBy(field);
    setOrder(field === "date" || field === "amount" ? "desc" : "asc");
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
                sortDirection={orderBy === field ? order : false}
              >
                <TableSortLabel
                  active={orderBy === field}
                  direction={orderBy === field ? order : "asc"}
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
          {sortedExpenses.map((expense) => {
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
