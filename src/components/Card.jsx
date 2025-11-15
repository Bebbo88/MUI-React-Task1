import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  CardActions,
  Button,
  Rating,
  Box,
} from "@mui/material";

export default function CardDemo() {
  return (
    <Card
      sx={{
        maxWidth: 345,
        borderRadius: 4,
        boxShadow: "0px 8px 24px rgba(0,0,0,0.12)",
        overflow: "hidden",
        transition: "0.3s",
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image="https://images.unsplash.com/photo-1506765515384-028b60a970df"
        alt="Modern UI"
      />

      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          Modern UI Card
        </Typography>

        <Typography variant="body2" color="text.secondary">
          A clean, modern Material UI card design with smooth hover effects and
          beautiful layout.
        </Typography>

        <Box mt={2}>
          <Rating name="read-only" value={4} readOnly />
        </Box>
      </CardContent>

      <CardActions>
        <Button size="small" variant="contained">
          Learn More
        </Button>
        <Button size="small">Share</Button>
      </CardActions>
    </Card>
  );
}
