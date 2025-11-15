import { Select, MenuItem, FormControl, InputLabel } from "@mui/material";

export default function SelectDemo() {
  return (
    <FormControl fullWidth>
      <InputLabel>Age</InputLabel>
      <Select defaultValue={10} label="Age">
        <MenuItem value={10}>Ten</MenuItem>
        <MenuItem value={20}>Twenty</MenuItem>
      </Select>
    </FormControl>
  );
}
