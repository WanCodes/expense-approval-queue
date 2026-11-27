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
  visible: boolean;
  onSubmittingChange?: (expenseId: number | null) => void;
}

export function ExpenseActions({
  expenseId,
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
        aria-busy="true"
        aria-live="polite"
      >
        <CircularProgress size={18} />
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
    <>
      <Tooltip title="Approve">
        <span>
          <IconButton
            aria-label="Approve expense"
            color="success"
            size="small"
            disabled={isPending}
            onClick={() => mutate({ id: expenseId, status: "approved" })}
          >
            <CheckIcon fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>
      <Tooltip title="Reject">
        <span>
          <IconButton
            aria-label="Reject expense"
            color="error"
            size="small"
            disabled={isPending}
            onClick={() => mutate({ id: expenseId, status: "rejected" })}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </span>
      </Tooltip>
    </>
  );
}
