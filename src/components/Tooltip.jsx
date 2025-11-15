import { Tooltip, Button } from "@mui/material";

export default function TooltipDemo() {
  return (
    <Tooltip title="Delete">
      <Button>Hover me</Button>
    </Tooltip>
  );
}
