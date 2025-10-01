import { Card, CardContent, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText, Button } from '@mui/material';

import { avatars } from '../../assets/avatarPlaceholders';

const stories = [
  { name: 'Anna Mull', time: '1 hour ago', avatar: avatars.anna },
  { name: 'Ira Membrt', time: '8 hour ago', avatar: avatars.ira },
  { name: 'Bob Frappios', time: '9 hour ago', avatar: avatars.bob },
];

export default function Stories() {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 600, mb: 1 }}>
          Stories
        </Typography>
        <List>
          {stories.map((story) => (
            <ListItem key={story.name} sx={{ py: 1, px: 0 }}>
              <ListItemAvatar>
                <Avatar src={story.avatar} alt={story.name} sx={{ width: 40, height: 40 }} />
              </ListItemAvatar>
              <ListItemText
                primary={<Typography sx={{ fontWeight: 500 }}>{story.name}</Typography>}
                secondary={<Typography variant="caption" color="text.secondary">{story.time}</Typography>}
              />
            </ListItem>
          ))}
        </List>
        <Button variant="contained" sx={{ width: '100%', mt: 1, bgcolor: '#3B82F6', borderRadius: 2, fontWeight: 600, fontSize: 15, py: 1.2, ':hover': { bgcolor: '#2563EB' } }}>See All</Button>
      </CardContent>
    </Card>
  );
}
