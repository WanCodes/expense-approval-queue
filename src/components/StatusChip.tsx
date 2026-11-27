import { Chip } from "@mui/material";
import { ExpenseStatus } from "../types/expense";
import { getStatusColor } from "../utils/getStatusColor";

interface StatusChipProps {
  status: ExpenseStatus;
}

export function StatusChip({ status }: StatusChipProps) {
  return (
    <Chip
      label={status}
      color={getStatusColor(status)}
      size="small"
      sx={{ textTransform: "capitalize" }}
    />
  );
}
