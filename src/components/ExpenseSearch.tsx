import ClearIcon from "@mui/icons-material/Clear";
import SearchIcon from "@mui/icons-material/Search";
import { IconButton, InputAdornment, TextField } from "@mui/material";

interface ExpenseSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ExpenseSearch({ value, onChange }: ExpenseSearchProps) {
  return (
    <TextField
      id="expense-search"
      size="small"
      label="Search expenses"
      placeholder="Employee or merchant"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      helperText="Search by employee name or merchant"
      sx={{
        minWidth: { xs: "100%", sm: 220 },
        width: { xs: "100%", sm: "auto" },
        flex: { sm: 1 },
      }}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" color="action" aria-hidden />
            </InputAdornment>
          ),
          endAdornment: value ? (
            <InputAdornment position="end">
              <IconButton
                aria-label="Clear search"
                size="small"
                onClick={() => onChange("")}
                edge="end"
              >
                <ClearIcon fontSize="small" aria-hidden />
              </IconButton>
            </InputAdornment>
          ) : undefined,
        },
      }}
    />
  );
}
