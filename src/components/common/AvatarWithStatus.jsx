import { Avatar, Box } from '@mui/material';

export default function AvatarWithStatus({ name = 'A', status = 'online' }) {
  return (
    <Box sx={{ position: 'relative', display: 'inline-block' }}>
      <Avatar>{name[0]}</Avatar>
      <Box
        sx={{
          position: 'absolute',
          bottom: 2,
          right: 2,
          width: 10,
          height: 10,
          borderRadius: '50%',
          bgcolor: status === 'online' ? 'green' : 'gray',
          border: '2px solid white',
        }}
      />
    </Box>
  );
}
