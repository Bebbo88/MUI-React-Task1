import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";

export default function GridDemo() {
  return (
    <Grid container spacing={2}>
      <Grid item xs={6}>
        <Paper>xs=6</Paper>
      </Grid>
      <Grid item xs={6}>
        <Paper>xs=6</Paper>
      </Grid>
    </Grid>
  );
}
