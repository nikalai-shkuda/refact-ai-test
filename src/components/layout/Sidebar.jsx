import React from 'react';
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Box,
} from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import WidgetsRoundedIcon from '@mui/icons-material/WidgetsRounded';
import MapRoundedIcon from '@mui/icons-material/MapRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';
import AppSettingsAltRoundedIcon from '@mui/icons-material/AppSettingsAltRounded';
import TableChartRoundedIcon from '@mui/icons-material/TableChartRounded';
import ViewModuleRoundedIcon from '@mui/icons-material/ViewModuleRounded';

const sections = [
  {
    title: 'Home',
    items: [
      { label: 'Dashboard', icon: <HomeRoundedIcon fontSize="small" />, active: true },
      { label: 'Menu Style', icon: <ViewModuleRoundedIcon fontSize="small" />, chevron: true },
    ],
  },
  {
    title: 'Pages',
    items: [
      { label: 'Example', icon: <WidgetsRoundedIcon fontSize="small" />, chevron: true },
      { label: 'Widgets', icon: <WidgetsRoundedIcon fontSize="small" />, chevron: true },
      { label: 'Maps', icon: <MapRoundedIcon fontSize="small" />, chevron: true },
      { label: 'Authentication', icon: <LockRoundedIcon fontSize="small" />, chevron: true },
      { label: 'Users', icon: <PeopleAltRoundedIcon fontSize="small" />, chevron: true, selected: true },
      { label: 'Error 404', icon: <ErrorOutlineRoundedIcon fontSize="small" /> },
      { label: 'Error 505', icon: <ErrorOutlineRoundedIcon fontSize="small" /> },
      { label: 'Maintence', icon: <AppSettingsAltRoundedIcon fontSize="small" /> },
    ],
  },
  {
    title: 'Elements',
    items: [
      { label: 'Components', icon: <WidgetsRoundedIcon fontSize="small" />, chevron: true },
      { label: 'Form', icon: <ViewModuleRoundedIcon fontSize="small" />, chevron: true },
      { label: 'Table', icon: <TableChartRoundedIcon fontSize="small" />, chevron: true },
      { label: 'Icons', icon: <ViewModuleRoundedIcon fontSize="small" />, chevron: true },
    ],
  },
];

export default function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: 240,
          boxSizing: 'border-box',
          background: '#f8fafc',
          borderRight: 'none',
          p: 1.5,
        },
      }}
    >
      <Box sx={{ px: 0.5 }}>
        {sections.map((section, sIdx) => (
          <Box key={section.title} sx={{ mb: 2 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', px: 1.5 }}>
              {section.title}
            </Typography>
            <List disablePadding>
              {section.items.map((item) => {
                const isActive = item.active;
                const isSelected = item.selected && !item.active; // lighter state
                const baseStyles = {
                  borderRadius: 2,
                  mt: 0.5,
                  px: 1,
                  '& .MuiListItemIcon-root': {
                    minWidth: 32,
                    color: isActive ? '#fff' : '#64748b',
                  },
                };
                const variantStyles = isActive
                  ? {
                      backgroundColor: '#4f46e5',
                      color: '#fff',
                      '&:hover': { backgroundColor: '#4f46e5' },
                    }
                  : isSelected
                  ? {
                      backgroundColor: '#e0e7ff',
                      color: '#111827',
                      '& .MuiListItemIcon-root': { color: '#4f46e5' },
                      '&:hover': { backgroundColor: '#e0e7ff' },
                    }
                  : {
                      color: '#0f172a',
                      '&:hover': { backgroundColor: '#f1f5f9' },
                    };

                return (
                  <ListItemButton key={item.label} sx={{ ...baseStyles, ...variantStyles }}>
                    <ListItemIcon>{item.icon}</ListItemIcon>
                    <ListItemText
                      primaryTypographyProps={{ fontSize: 14, fontWeight: 500 }}
                      primary={item.label}
                    />
                    {item.chevron && (
                      <ChevronRightRoundedIcon
                        fontSize="small"
                        sx={{ color: isActive ? '#fff' : '#94a3b8' }}
                      />
                    )}
                  </ListItemButton>
                );
              })}
            </List>
            {sIdx !== sections.length - 1 && (
              <Divider sx={{ my: 1.25, mx: 1.5, borderColor: '#e5e7eb' }} />
            )}
          </Box>
        ))}
      </Box>
    </Drawer>
  );
}
