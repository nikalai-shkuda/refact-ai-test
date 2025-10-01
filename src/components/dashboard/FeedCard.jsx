import { Card, CardContent, Typography, Box, Avatar, Button, TextField, InputAdornment, IconButton as MuiIconButton } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined';
import SendIcon from '@mui/icons-material/Send';
import { avatars } from '../../assets/avatarPlaceholders';

export default function FeedCard() {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
          <Avatar src={avatars.wade} alt="Wade Warren" sx={{ width: 48, height: 48 }} />
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>Wade Warren</Typography>
            <Typography variant="caption" color="text.secondary">8 hours ago</Typography>
          </Box>
        </Box>
        <Typography variant="body2" sx={{ mb: 2, color: '#64748B' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Id quam tortor nec arcu. Euismod neque ultricies eget adipiscing condimentum.Lorem ipsum dolor sit amet, consectetur adipiscing elit. Id quam tortor nec arcu. Euismod neque ultricies eget adipiscing condimentum.
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <MuiIconButton size="small"><FavoriteBorderIcon fontSize="small" /></MuiIconButton>
            <Typography variant="caption" color="text.secondary">140</Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <MuiIconButton size="small"><ShareOutlinedIcon fontSize="small" /></MuiIconButton>
            <Typography variant="caption" color="text.secondary">99 Share</Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: '#F1F5F9', borderRadius: 2, px: 1, py: 0.5 }}>
          <Avatar src={avatars.paul} alt="Paul Molive" sx={{ width: 32, height: 32 }} />
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" sx={{ fontSize: 14, fontWeight: 500 }}>Paul Molive</Typography>
            <Typography variant="caption" color="text.secondary">Lorem ipsum dolor sit amet, consectetur elit.</Typography>
          </Box>
        </Box>
        <TextField
          variant="standard"
          placeholder="Recipient's Username"
          fullWidth
          InputProps={{
            disableUnderline: true,
            endAdornment: (
              <InputAdornment position="end">
                <MuiIconButton size="small">
                  <SendIcon />
                </MuiIconButton>
              </InputAdornment>
            ),
            sx: { mt: 1, bgcolor: '#F1F5F9', borderRadius: 2, px: 1, py: 0.5 },
          }}
          sx={{ mt: 1 }}
        />
      </CardContent>
    </Card>
  );
}

