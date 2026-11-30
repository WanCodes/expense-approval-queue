import { Chip } from "@mui/material";
import { ExpenseStatus } from "../../types/expense";
import { getStatusColor } from "../../utils/getStatusColor";

interface StatusChipProps {
  status: ExpenseStatus;
}

export function StatusChip({ status }: StatusChipProps) {
  const label = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <Chip
      label={label}
      color={getStatusColor(status)}
      size="small"
      aria-label={`Status: ${label}`}
    />
  );
}
