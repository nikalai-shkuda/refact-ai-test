import { Card, CardContent, Typography, Grid, Box } from '@mui/material';

export default function Gallery() {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">Gallery</Typography>
        <Grid container spacing={1} sx={{ mt: 1 }}>
          {[...Array(9)].map((_, i) => (
            <Grid item xs={4} key={i}>
              <Box sx={{ width: '100%', aspectRatio: '1', bgcolor: '#e0e7ef', borderRadius: 2 }} />
            </Grid>
          ))}
        </Grid>
      </CardContent>
    </Card>
  );
}
