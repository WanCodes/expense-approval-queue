import {
  Box,
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  MOBILE_LIST_ITEM_HEIGHT_PX,
  TABLE_HEADER_HEIGHT_PX,
  TABLE_ROW_HEIGHT_PX,
} from "../../utils/layout";

interface ExpenseResultsSkeletonProps {
  pageSize: number;
  showActions?: boolean;
}

export function ExpenseResultsSkeleton({
  pageSize,
  showActions = true,
}: ExpenseResultsSkeletonProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const columnCount = showActions ? 7 : 6;

  if (isMobile) {
    return (
      <Box aria-hidden sx={{ height: "100%" }}>
        {Array.from({ length: pageSize }, (_, index) => (
          <Box
            key={index}
            sx={{
              py: 1.5,
              height: MOBILE_LIST_ITEM_HEIGHT_PX,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 1,
              borderBottom: index === pageSize - 1 ? 0 : 1,
              borderColor: "divider",
              overflow: "hidden",
            }}
          >
            <Skeleton width="40%" height={22} />
            <Skeleton width="55%" height={16} />
            <Skeleton width="30%" height={22} />
          </Box>
        ))}
      </Box>
    );
  }

  return (
    <TableContainer aria-hidden>
      <Table size="small" aria-label="Loading expense approval table">
        <TableHead>
          <TableRow sx={{ height: TABLE_HEADER_HEIGHT_PX }}>
            {Array.from({ length: columnCount }, (_, index) => (
              <TableCell key={index}>
                <Skeleton
                  width={index === columnCount - 1 && showActions ? 64 : 80}
                  height={18}
                />
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {Array.from({ length: pageSize }, (_, index) => (
            <TableRow key={index} sx={{ height: TABLE_ROW_HEIGHT_PX }}>
              {Array.from({ length: columnCount }, (__, cellIndex) => (
                <TableCell key={cellIndex}>
                  <Skeleton
                    width={
                      cellIndex === 1 ||
                      (showActions && cellIndex === columnCount - 1)
                        ? 56
                        : 96
                    }
                    height={18}
                  />
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
