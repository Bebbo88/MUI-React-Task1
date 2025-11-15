import { Box } from "@mui/material";
import TextField from "@mui/material/TextField";

export default function TextFieldDemo() {
  return (
    <Box xs={{ display: "flex", gap: 10 }}>
      <TextField label="Standard" variant="standard" />
      <TextField label="Outlined" variant="outlined" />
      <TextField label="Filled" variant="filled" />
    </Box>
  );
}
