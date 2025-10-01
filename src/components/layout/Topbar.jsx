import { AppBar, Toolbar, Box, IconButton, Avatar, Typography, InputBase, Paper, Divider } from '@mui/material';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import CampaignOutlinedIcon from '@mui/icons-material/CampaignOutlined';
import StarOutlineIcon from '@mui/icons-material/StarOutline';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

export default function Topbar() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        background: '#fff',
        color: 'black',
        boxShadow: '0 2px 8px 0 rgba(0,0,0,0.03)',
        height: 56,
        justifyContent: 'center',
        zIndex: 1201,
      }}
    >
      <Toolbar sx={{ minHeight: 56, px: 3, justifyContent: 'space-between', gap: 2 }}>
        {/* Left: Logo + Project Name + Search */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <AutoAwesomeIcon sx={{ color: '#2563eb', fontSize: 28, mr: 1 }} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#22223b', mr: 2, fontSize: 20 }}>
            Hope Ui
          </Typography>
          <Paper
            component="form"
            sx={{
              p: '2px 8px',
              display: 'flex',
              alignItems: 'center',
              width: 220,
              height: 34,
              boxShadow: 'none',
              border: '1px solid #e5e7eb',
              borderRadius: 2,
              background: '#f8fafc',
            }}
          >
            <InputBase
              sx={{ ml: 1, flex: 1, fontSize: 14 }}
              placeholder="Search..."
              inputProps={{ 'aria-label': 'search' }}
            />
          </Paper>
        </Box>
        {/* Right: Language, Icons, Avatar, User Info */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box sx={{ fontSize: 22, mr: 1 }}>🇬🇧</Box>
          <IconButton size="small" sx={{ color: '#64748b' }}><NotificationsNoneIcon /></IconButton>
          <IconButton size="small" sx={{ color: '#64748b' }}><CampaignOutlinedIcon /></IconButton>
          <Avatar sx={{ width: 32, height: 32, bgcolor: '#2563eb', color: '#fff', fontWeight: 700, ml: 1 }}>A</Avatar>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', ml: 1 }}>
            <Typography sx={{ fontWeight: 600, fontSize: 14, lineHeight: 1.1 }}>Austin Robertson</Typography>
            <Typography sx={{ fontSize: 12, color: '#64748b', lineHeight: 1.1 }}>Marketing Administrator</Typography>
          </Box>
        </Box>
      </Toolbar>
      <Divider sx={{ position: 'absolute', left: 0, right: 0, top: 56 }} />
    </AppBar>
  );
}
