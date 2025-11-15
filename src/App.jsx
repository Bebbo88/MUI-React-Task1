import React from "react";

import ButtonsDemo from "./components/Buttons";
import BoxDemo from "./components/Box";
import TypographyDemo from "./components/Typography";
import { Box, Divider, Typography } from "@mui/material";
import GridDemo from "./components/Grid";
import ContainerDemo from "./components/Container";
import TextFieldDemo from "./components/TextField";
import SelectDemo from "./components/Select";
import CheckboxDemo from "./components/Checkbox";
import RadioDemo from "./components/RadioButtons";
import AppBarDemo from "./components/AppBar";
import ToolbarDemo from "./components/Toolbar";
import TabsDemo from "./components/Tabs";
import CardDemo from "./components/Card";
import TableDemo from "./components/Table";
import ChipsDemo from "./components/Chips";
import TooltipDemo from "./components/Tooltip";
import DataGridDemo from "./components/DataGrid";

export default function App() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        border: "10px solid black",
        borderRadius: 20,
      }}
    >
      <TypographyDemo variant="h4" gutterBottom>
        Buttons
      </TypographyDemo>
      <Divider sx={{ mb: 2 }} />
      <ButtonsDemo />
      <Typography variant="h4" gutterBottom sx={{ mt: 6 }}>
        Typography
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <TypographyDemo />

      <Typography variant="h4" gutterBottom sx={{ mt: 6 }}>
        Layout Components
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <GridDemo />
      <Box mt={2}>
        <BoxDemo />
      </Box>
      <Box mt={2}>
        <ContainerDemo />
      </Box>

      <Typography variant="h4" gutterBottom sx={{ mt: 6 }}>
        Forms
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <TextFieldDemo />
      <Box mt={2}>
        <SelectDemo />
      </Box>
      <Box mt={2}>
        <CheckboxDemo />
      </Box>
      <Box mt={2}>
        <RadioDemo />
      </Box>

      <Typography variant="h4" gutterBottom sx={{ mt: 6 }}>
        Navigation
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <AppBarDemo />

      <Typography variant="h4" gutterBottom sx={{ mt: 6 }}>
        Data Display
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <CardDemo />
      <Box mt={2}>
        <TableDemo />
      </Box>
      <Box mt={2}>
        <ChipsDemo />
      </Box>
      <Box mt={2}>
        <TooltipDemo />
      </Box>

      <Typography variant="h4" gutterBottom sx={{ mt: 6 }}>
        Data Grid
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <DataGridDemo />
    </Box>
  );
}
