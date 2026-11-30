import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  CircularProgress,
  IconButton,
  Tooltip,
  Typography,
} from "@mui/material";
import { ExpenseStatus } from "../../../types/expense";

interface ExpenseActionsProps {
  employeeName: string;
  status: ExpenseStatus;
  isSubmitting: boolean;
  disabled?: boolean;
  onApprove: () => void;
  onReject: () => void;
}

export function ExpenseActions({
  employeeName,
  status,
  isSubmitting,
  disabled = false,
  onApprove,
  onReject,
}: ExpenseActionsProps) {
  const isPending = status === "pending";

  if (!isPending && !isSubmitting) {
    return null;
  }

  if (isSubmitting) {
    return (
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          minWidth: 72,
          minHeight: 34,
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

  return (
    <Box
      role="group"
      aria-label={`Actions for ${employeeName}`}
      sx={{
        display: "inline-flex",
        minWidth: 72,
        minHeight: 34,
        justifyContent: "flex-end",
      }}
    >
      <Tooltip title={`Approve expense for ${employeeName}`} describeChild>
        <IconButton
          aria-label={`Approve expense for ${employeeName}`}
          color="success"
          size="small"
          disabled={disabled}
          onClick={onApprove}
        >
          <CheckIcon fontSize="small" aria-hidden />
        </IconButton>
      </Tooltip>
      <Tooltip title={`Reject expense for ${employeeName}`} describeChild>
        <IconButton
          aria-label={`Reject expense for ${employeeName}`}
          color="error"
          size="small"
          disabled={disabled}
          onClick={onReject}
        >
          <CloseIcon fontSize="small" aria-hidden />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
