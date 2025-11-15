import { Box } from "@mui/material";
import Button from "@mui/material/Button";

export default function ButtonsDemo() {
  return (
    <Box sx={{ display: "flex", gap: 10 }}>
      <Button variant="contained">Primary</Button>
      <Button variant="contained" color="secondary">
        Secondary
      </Button>
      <Button variant="contained" disabled>
        Disabled
      </Button>
      <Button variant="outlined">Outlined</Button>
    </Box>
  );
}
