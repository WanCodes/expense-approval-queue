import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton, Tooltip } from "@mui/material";

interface ExpenseActionsProps {
  visible: boolean;
}

export function ExpenseActions({ visible }: ExpenseActionsProps) {
  if (!visible) {
    return null;
  }

  return (
    <>
      <Tooltip title="Approve">
        <IconButton aria-label="Approve expense" color="success" size="small">
          <CheckIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <Tooltip title="Reject">
        <IconButton aria-label="Reject expense" color="error" size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </>
  );
}
