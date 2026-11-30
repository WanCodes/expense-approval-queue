import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import {
  ExpenseStatusFilter,
  STATUS_FILTERS,
  getStatusFilterLabel,
} from "../../types/expense";

interface StatusFilterProps {
  value: ExpenseStatusFilter;
  onChange: (value: ExpenseStatusFilter) => void;
}

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  const handleChange = (event: SelectChangeEvent) => {
    onChange(event.target.value as ExpenseStatusFilter);
  };

  return (
    <FormControl
      size="small"
      sx={{
        minWidth: { xs: "100%", sm: 160 },
        width: { xs: "100%", sm: "auto" },
      }}
    >
      <InputLabel id="status-filter-label">Status</InputLabel>
      <Select
        id="status-filter"
        labelId="status-filter-label"
        label="Status"
        value={value}
        onChange={handleChange}
        inputProps={{
          "aria-label": "Filter expenses by status",
        }}
      >
        {STATUS_FILTERS.map((filter) => (
          <MenuItem key={filter} value={filter}>
            {getStatusFilterLabel(filter)}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
