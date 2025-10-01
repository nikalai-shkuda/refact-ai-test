import { Card, CardContent, Typography, Avatar, Box, IconButton, CircularProgress } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import StarHalfIcon from '@mui/icons-material/StarHalf';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

export default function UserCard() {
  // Example avatar image
  const avatarUrl = 'https://randomuser.me/api/portraits/men/32.jpg';
  // Rating: 3.5
  const rating = 3.5;
  const stars = [1, 2, 3, 4, 5].map((i) => {
    if (i <= Math.floor(rating)) return <StarIcon key={i} sx={{ color: '#facc15' }} fontSize="small" />;
    if (i - rating === 0.5) return <StarHalfIcon key={i} sx={{ color: '#facc15' }} fontSize="small" />;
    return <StarBorderIcon key={i} sx={{ color: '#e5e7eb' }} fontSize="small" />;
  });

  return (
    <Card sx={{ borderRadius: 3, boxShadow: '0 2px 12px 0 rgba(16,30,54,0.08)', p: 1, minWidth: 280 }}>
      <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 500, mb: 0.5 }}>
          Regina Miles
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Trainer Expert
        </Typography>
        <Box sx={{ position: 'relative', mb: 2 }}>
          <CircularProgress
            variant="determinate"
            value={80}
            thickness={4}
            size={80}
            sx={{ color: '#2563eb', position: 'absolute', top: 0, left: 0 }}
          />
          <Avatar
            src={avatarUrl}
            alt="Regina Miles"
            sx={{ width: 64, height: 64, position: 'relative', top: 8, left: 8, boxShadow: 2 }}
          />
        </Box>
        <Box sx={{ display: 'flex', gap: 0.5, mb: 1 }}>
          {stars}
        </Box>
        <Typography variant="body2" align="center" color="text.secondary" sx={{ mb: 2 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 1 }}>
          <IconButton size="small" color="primary">
            <CalendarMonthIcon />
          </IconButton>
          <IconButton size="small" color="primary">
            <ChatBubbleOutlineIcon />
          </IconButton>
          <IconButton size="small" color="primary">
            <MoreHorizIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
}
