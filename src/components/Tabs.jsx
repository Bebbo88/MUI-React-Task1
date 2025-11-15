import { Tabs, Tab } from "@mui/material";
import { useState } from "react";

export default function TabsDemo() {
  const [value, setValue] = useState(0);

  return (
    <Tabs value={value} onChange={(e, v) => setValue(v)}>
      <Tab label="Item One" />
      <Tab label="Item Two" />
      <Tab label="Item Three" />
    </Tabs>
  );
}
