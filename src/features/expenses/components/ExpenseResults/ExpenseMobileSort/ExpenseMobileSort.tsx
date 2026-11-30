import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import {
  FormControl,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Stack,
  Tooltip,
} from "@mui/material";
import {
  EXPENSE_SORT_FIELDS,
  ExpenseSortField,
  SortDirection,
  getDefaultSortDirection,
  getExpenseSortFieldLabel,
} from "../../../types/expense";

interface ExpenseMobileSortProps {
  sortBy: ExpenseSortField;
  sortDir: SortDirection;
  onSortChange: (field: ExpenseSortField, direction: SortDirection) => void;
}

export function ExpenseMobileSort({
  sortBy,
  sortDir,
  onSortChange,
}: ExpenseMobileSortProps) {
  const handleFieldChange = (event: SelectChangeEvent) => {
    const field = event.target.value as ExpenseSortField;
    onSortChange(
      field,
      field === sortBy ? sortDir : getDefaultSortDirection(field)
    );
  };

  const handleDirectionToggle = () => {
    onSortChange(sortBy, sortDir === "asc" ? "desc" : "asc");
  };

  const nextDirectionLabel =
    sortDir === "asc"
      ? "Change sort direction to descending"
      : "Change sort direction to ascending";

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{ alignItems: "center", mb: 1.5, flexShrink: 0 }}
    >
      <FormControl size="small" sx={{ flex: 1, minWidth: 0 }}>
        <InputLabel id="expense-mobile-sort-label">Sort by</InputLabel>
        <Select
          id="expense-mobile-sort"
          labelId="expense-mobile-sort-label"
          label="Sort by"
          value={sortBy}
          onChange={handleFieldChange}
          inputProps={{
            "aria-label": "Sort expenses by",
          }}
        >
          {EXPENSE_SORT_FIELDS.map((field) => (
            <MenuItem key={field} value={field}>
              {getExpenseSortFieldLabel(field)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <Tooltip title={nextDirectionLabel} describeChild>
        <IconButton
          aria-label={nextDirectionLabel}
          aria-pressed={sortDir === "desc"}
          color="primary"
          size="small"
          onClick={handleDirectionToggle}
          sx={{
            border: 1,
            borderColor: "divider",
            borderRadius: 1,
            width: 40,
            height: 40,
          }}
        >
          {sortDir === "asc" ? (
            <ArrowUpwardIcon fontSize="small" aria-hidden />
          ) : (
            <ArrowDownwardIcon fontSize="small" aria-hidden />
          )}
        </IconButton>
      </Tooltip>
    </Stack>
  );
}
