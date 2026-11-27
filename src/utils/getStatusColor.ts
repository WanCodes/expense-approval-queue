import { ChipProps } from "@mui/material";
import { ExpenseStatus } from "../types/expense";

export function getStatusColor(
  status: ExpenseStatus
): NonNullable<ChipProps["color"]> {
  switch (status) {
    case "pending":
      return "warning";
    case "approved":
      return "success";
    case "rejected":
      return "error";
    default:
      return "default";
  }
}
