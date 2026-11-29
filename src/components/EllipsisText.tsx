import { Box, Tooltip } from "@mui/material";
import { ElementType } from "react";

interface EllipsisTextProps {
  text: string;
  component?: ElementType;
  dateTime?: string;
}

/** Truncates overflowing text and shows the full value on hover. */
export function EllipsisText({
  text,
  component = "span",
  dateTime,
}: EllipsisTextProps) {
  return (
    <Tooltip title={text} describeChild enterDelay={300}>
      <Box
        component={component}
        dateTime={dateTime}
        title={text}
        sx={{
          display: "block",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
          minWidth: 0,
        }}
      >
        {text}
      </Box>
    </Tooltip>
  );
}
