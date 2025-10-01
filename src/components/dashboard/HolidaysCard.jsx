import { Card, CardContent, Typography, Box, Avatar, IconButton, List, ListItem, ListItemText } from '@mui/material';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';

const avatarUrl = 'https://randomuser.me/api/portraits/men/32.jpg'; // Example avatar

export default function HolidaysCard() {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, background: '#fff' }}>
      <CardContent sx={{ p: 3, pb: '24px !important', position: 'relative' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
            59 Holidays
          </Typography>
          <IconButton size="small" sx={{ background: '#FF6B00', borderRadius: 2, p: 1, ml: 1 }}>
            <SentimentSatisfiedAltIcon sx={{ color: '#fff' }} />
          </IconButton>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
          <Avatar src={avatarUrl} sx={{ width: 40, height: 40 }} />
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>Web Workshop</Typography>
            <Typography variant="caption" color="text.secondary">1 hour ago</Typography>
          </Box>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.Lorem ipsum dolor sit amet
        </Typography>
        <List dense sx={{ pl: 2 }}>
          <ListItem disableGutters sx={{ py: 0 }}>
            <ListItemText primary={<Typography variant="body2" sx={{ color: 'text.secondary' }}>– Agens Reppligers</Typography>} />
          </ListItem>
          <ListItem disableGutters sx={{ py: 0 }}>
            <ListItemText primary={<Typography variant="body2" sx={{ color: 'text.secondary' }}>– Managements</Typography>} />
          </ListItem>
          <ListItem disableGutters sx={{ py: 0 }}>
            <ListItemText primary={<Typography variant="body2" sx={{ color: 'text.secondary' }}>– Creative Sprint</Typography>} />
          </ListItem>
        </List>
      </CardContent>
    </Card>
  );
}

