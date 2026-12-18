import { Autocomplete, MenuItem, Stack, TextField } from "@mui/material";
import { locationOptions } from "./locationFilterUtils";

export default function LocationFilters({ records, value, onChange }) {
  return (
    <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 2 }}>
      {["city", "county"].map((field) => (
        <Autocomplete
          key={field}
          multiple
          disableCloseOnSelect
          filterSelectedOptions
          options={locationOptions(records, field)}
          value={value[field] || []}
          onChange={(_, selection) => onChange(field, selection)}
          sx={{ width: { xs: 1, sm: 320 } }}
          renderInput={(params) => (
            <TextField
              {...params}
              slotProps={{
                input: params.InputProps,
                htmlInput: {
                  ...params.inputProps,
                  autoComplete: "new-password",
                  name: `crm-filter-${field === "city" ? "locality" : "area"}-query`,
                  "data-1p-ignore": "true",
                  "data-bwignore": "true",
                  "data-form-type": "other",
                  "data-lpignore": "true",
                },
              }}
              label={field === "city" ? "City" : "County"}
              placeholder="All"
            />
          )}
        />
      ))}
      <TextField
        select
        label="Street address"
        value={value.streetAddress || "all"}
        onChange={(event) => onChange("streetAddress", event.target.value)}
        sx={{ width: { xs: 1, sm: 240 } }}
      >
        <MenuItem value="all">All records</MenuItem>
        <MenuItem value="missing">Missing street address</MenuItem>
        <MenuItem value="present">Has street address</MenuItem>
      </TextField>
    </Stack>
  );
}
