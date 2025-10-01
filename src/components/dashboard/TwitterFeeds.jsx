import { Card, CardContent, Typography, Box, Avatar } from '@mui/material';

const feeds = [
  { name: 'Jane Cooper', handle: '@janeco', date: '07 Jan 2020', text: 'Lorem ipsum dolor sit amet.', tag: '#Html #Bootstrap' },
  { name: 'Jane Cooper', handle: '@janeco', date: '07 Jan 2020', text: 'Lorem ipsum dolor sit amet.', tag: '#Html #Bootstrap' },
];

export default function TwitterFeeds() {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">Twitter Feeds</Typography>
        {feeds.map((feed, idx) => (
          <Box key={idx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, mt: 2 }}>
            <Avatar>{feed.name[0]}</Avatar>
            <Box>
              <Typography variant="subtitle2">{feed.name} <span style={{ color: '#64748b', fontWeight: 400 }}>{feed.handle}</span></Typography>
              <Typography variant="caption" color="text.secondary">{feed.date}</Typography>
              <Typography variant="body2">{feed.text}</Typography>
              <Typography variant="caption" color="primary.main">{feed.tag}</Typography>
            </Box>
          </Box>
        ))}
      </CardContent>
    </Card>
  );
}
