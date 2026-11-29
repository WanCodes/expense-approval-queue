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
import { TABLE_HEADER_HEIGHT_PX, TABLE_ROW_HEIGHT_PX } from "../utils/layout";
import { EllipsisText } from "./EllipsisText";
import { ExpenseActions } from "./ExpenseActions";
import { StatusChip } from "./StatusChip";

interface ExpenseDataTableProps {
  expenses: Expense[];
  showActions: boolean;
  sortBy: ExpenseSortField;
  sortDir: SortDirection;
  onSortChange: (field: ExpenseSortField, direction: SortDirection) => void;
  activeExpenseId: number | null;
  isDecisionPending: boolean;
  onApprove: (expenseId: number) => void;
  onReject: (expenseId: number) => void;
}

interface SortableColumn {
  field: ExpenseSortField;
  label: string;
  align?: "right";
  width?: number | string;
}

const SORTABLE_COLUMNS: SortableColumn[] = [
  { field: "employee_name", label: "Employee" },
  { field: "amount", label: "Amount", align: "right", width: 75 },
  { field: "merchant", label: "Merchant" },
  { field: "category", label: "Category" },
  { field: "date", label: "Date & time", width: 120 },
  { field: "status", label: "Status", width: 73 },
];

export function ExpenseDataTable({
  expenses,
  showActions,
  sortBy,
  sortDir,
  onSortChange,
  activeExpenseId,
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
      <Table
        size="small"
        aria-label="Expense approval table"
        sx={{ tableLayout: "fixed" }}
      >
        <TableHead>
          <TableRow sx={{ height: TABLE_HEADER_HEIGHT_PX }}>
            {SORTABLE_COLUMNS.map(({ field, label, align, width }) => (
              <TableCell
                key={field}
                scope="col"
                align={align}
                sortDirection={sortBy === field ? sortDir : false}
                sx={{
                  ...(width ? { width } : undefined),
                  ...(field === "status" ? { px: 0.5 } : undefined),
                }}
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
            {showActions && (
              <TableCell scope="col" align="right" sx={{ width: 72, px: 0.5 }}>
                Actions
              </TableCell>
            )}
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
                  height: TABLE_ROW_HEIGHT_PX,
                  opacity: isSubmitting ? 0.65 : 1,
                  transition: "opacity 0.15s ease",
                }}
              >
                <TableCell scope="row">
                  <EllipsisText text={expense.employee_name} />
                </TableCell>
                <TableCell align="right">
                  {formatCurrency(expense.amount)}
                </TableCell>
                <TableCell>
                  <EllipsisText text={expense.merchant} />
                </TableCell>
                <TableCell>
                  <EllipsisText text={expense.category} />
                </TableCell>
                <TableCell>
                  <EllipsisText
                    text={displayDateTime}
                    component="time"
                    dateTime={expense.date}
                  />
                </TableCell>
                <TableCell sx={{ px: 0.5 }}>
                  <StatusChip status={expense.status} />
                </TableCell>
                {showActions && (
                  <TableCell align="right" sx={{ px: 0.5 }}>
                    <ExpenseActions
                      employeeName={expense.employee_name}
                      status={expense.status}
                      isSubmitting={isSubmitting}
                      disabled={isDecisionPending}
                      onApprove={() => onApprove(expense.id)}
                      onReject={() => onReject(expense.id)}
                    />
                  </TableCell>
                )}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
