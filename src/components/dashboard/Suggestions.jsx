import { Card, CardContent, Typography, List, ListItem, ListItemAvatar, Avatar, ListItemText } from '@mui/material';

const suggestions = [
  { name: 'Paul Molive' },
  { name: 'Robert Fox' },
  { name: 'Jenny Wilson' },
  { name: 'Cody Fisher' },
  { name: 'Bessie Cooper' },
  { name: 'Wade Warren' },
  { name: 'Guy Hawkins' },
];

export default function Suggestions() {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="subtitle2" color="text.secondary">Suggestions</Typography>
        <List>
          {suggestions.map((user) => (
            <ListItem key={user.name}>
              <ListItemAvatar>
                <Avatar>{user.name[0]}</Avatar>
              </ListItemAvatar>
              <ListItemText primary={user.name} />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
}
