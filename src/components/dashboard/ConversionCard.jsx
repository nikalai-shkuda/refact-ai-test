import { Card, CardContent, Typography, Button, Box, InputBase, IconButton } from '@mui/material';
import SyncAltIcon from '@mui/icons-material/SyncAlt';
import MoreVertIcon from '@mui/icons-material/MoreVert';

export default function ConversionCard() {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, p: 0, background: '#fff' }}>
      <CardContent sx={{ p: 3, pb: '24px !important', position: 'relative' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ background: '#FF6B00', borderRadius: '8px', p: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <SyncAltIcon sx={{ color: '#fff' }} />
            </Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Conversion</Typography>
          </Box>
          <IconButton size="small">
            <MoreVertIcon />
          </IconButton>
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mb: 3 }}>
          <InputBase
            fullWidth
            placeholder="1000"
            endAdornment={<Typography sx={{ color: 'text.secondary', fontWeight: 500, minWidth: 32 }}>GRD</Typography>}
            sx={{
              background: '#F6F8FA',
              borderRadius: 2,
              px: 2,
              py: 1,
              fontWeight: 500,
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
            }}
          />
          <InputBase
            fullWidth
            placeholder="100"
            endAdornment={<Typography sx={{ color: 'text.secondary', fontWeight: 500, minWidth: 32 }}>USD</Typography>}
            sx={{
              background: '#F6F8FA',
              borderRadius: 2,
              px: 2,
              py: 1,
              fontWeight: 500,
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
            }}
          />
          <InputBase
            fullWidth
            placeholder="150"
            endAdornment={<Typography sx={{ color: 'text.secondary', fontWeight: 500, minWidth: 32 }}>Euro</Typography>}
            sx={{
              background: '#F6F8FA',
              borderRadius: 2,
              px: 2,
              py: 1,
              fontWeight: 500,
              fontSize: 16,
              display: 'flex',
              alignItems: 'center',
            }}
          />
        </Box>
        <Button variant="contained" sx={{ width: '100%', borderRadius: 1, background: '#3864FF', fontWeight: 600, fontSize: 16, textTransform: 'none', py: 1.2 }}>
          Archivel
        </Button>
      </CardContent>
    </Card>
  );
}

