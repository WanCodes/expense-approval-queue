import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  CircularProgress,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import { useEffect } from "react";
import { useUpdateExpenseStatus } from "../hooks/useUpdateExpenseStatus";

interface ExpenseActionsProps {
  expenseId: number;
  employeeName: string;
  visible: boolean;
  onSubmittingChange?: (expenseId: number | null) => void;
}

export function ExpenseActions({
  expenseId,
  employeeName,
  visible,
  onSubmittingChange,
}: ExpenseActionsProps) {
  const { mutate, isPending, variables } = useUpdateExpenseStatus();
  const isUpdating = isPending && variables?.id === expenseId;

  useEffect(() => {
    onSubmittingChange?.(isUpdating ? expenseId : null);

    return () => {
      if (isUpdating) {
        onSubmittingChange?.(null);
      }
    };
  }, [expenseId, isUpdating, onSubmittingChange]);

  if (!visible && !isUpdating) {
    return null;
  }

  if (isUpdating) {
    return (
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          minWidth: 88,
          justifyContent: "flex-end",
        }}
        role="status"
        aria-live="polite"
        aria-busy="true"
      >
        <CircularProgress
          size={18}
          aria-label={`Saving decision for ${employeeName}`}
        />
        <Typography variant="caption" color="text.secondary">
          Saving…
        </Typography>
      </Box>
    );
  }

  if (!visible) {
    return null;
  }

  return (
    <Box
      role="group"
      aria-label={`Actions for ${employeeName}`}
      sx={{ display: "inline-flex" }}
    >
      <Tooltip
        title={`Approve expense for ${employeeName}`}
        describeChild
      >
        <IconButton
          aria-label={`Approve expense for ${employeeName}`}
          color="success"
          size="small"
          disabled={isPending}
          onClick={() => mutate({ id: expenseId, status: "approved" })}
        >
          <CheckIcon fontSize="small" aria-hidden />
        </IconButton>
      </Tooltip>
      <Tooltip
        title={`Reject expense for ${employeeName}`}
        describeChild
      >
        <IconButton
          aria-label={`Reject expense for ${employeeName}`}
          color="error"
          size="small"
          disabled={isPending}
          onClick={() => mutate({ id: expenseId, status: "rejected" })}
        >
          <CloseIcon fontSize="small" aria-hidden />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
