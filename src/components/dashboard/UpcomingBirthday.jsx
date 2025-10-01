import { Card, CardContent, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText } from '@mui/material';

import { avatars } from '../../assets/avatarPlaceholders';

const users = [
  { name: 'Anna Mull', date: 'Today', avatar: avatars.anna },
  { name: 'Jacob Jones', date: 'Today', avatar: avatars.jacob },
  { name: 'Jenny Wilson', date: 'Today', avatar: avatars.jenny },
  { name: 'Leslie Alexander', date: 'Today', avatar: avatars.leslie },
];

export default function UpcomingBirthday() {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary" sx={{ fontWeight: 600, mb: 1 }}>
          Upcoming Birthday
        </Typography>
        <List>
          {users.map((user) => (
            <ListItem key={user.name} sx={{ py: 1, px: 0 }}>
              <ListItemAvatar>
                <Avatar src={user.avatar} alt={user.name} sx={{ width: 40, height: 40 }} />
              </ListItemAvatar>
              <ListItemText
                primary={<Typography sx={{ fontWeight: 500 }}>{user.name}</Typography>}
                secondary={<Typography variant="caption" color="text.secondary">{user.date}</Typography>}
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}
