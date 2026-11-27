import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import { StatusFilter as StatusFilterValue } from "../types/expense";

interface StatusFilterProps {
  value: StatusFilterValue;
  onChange: (value: StatusFilterValue) => void;
}

export function StatusFilter({ value, onChange }: StatusFilterProps) {
  const handleChange = (event: SelectChangeEvent) => {
    onChange(event.target.value as StatusFilterValue);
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
        <MenuItem value="all">All</MenuItem>
        <MenuItem value="pending">Pending</MenuItem>
        <MenuItem value="approved">Approved</MenuItem>
        <MenuItem value="rejected">Rejected</MenuItem>
      </Select>
    </FormControl>
  );
}
