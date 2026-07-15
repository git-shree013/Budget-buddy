import React from 'react';
import { AppBar, Toolbar, Button, Box, Menu, MenuItem, Typography, Stack, Divider } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router-dom';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';

const links = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Expenses', to: '/expenses' },
  { label: 'Income', to: '/income' },
  { label: 'Budgets', to: '/budgets' },
  { label: 'Analytics', to: '/analytics' },
  { label: 'Settings', to: '/settings' },
];

export default function NavBar({ onLogout }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    onLogout();
    window.location.href = '/login';
  };

  const goToSettings = () => {
    setAnchorEl(null);
    window.location.href = '/settings';
  };

  const openHelp = () => {
    setAnchorEl(null);
    window.open('https://www.example.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <AppBar position="sticky" elevation={0} sx={{ background: 'linear-gradient(90deg, #312e81 0%, #4f46e5 100%)', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
      <Toolbar sx={{ maxWidth: '1400px', width: '100%', mx: 'auto', py: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 800, mr: 3, letterSpacing: 0.5 }}>
          ExpenseFlow
        </Typography>
        <Box sx={{ flexGrow: 1, display: 'flex', gap: 1 }}>
          {links.map((item) => {
            const active = location.pathname === item.to;
            return (
              <Button
                key={item.to}
                component={RouterLink}
                to={item.to}
                color="inherit"
                sx={{
                  fontSize: '0.95rem',
                  fontWeight: active ? 700 : 500,
                  px: 1.5,
                  borderRadius: 999,
                  backgroundColor: active ? 'rgba(255,255,255,0.18)' : 'transparent',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.14)' },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>
        <Stack direction="row" spacing={1} alignItems="center">
          <Button
            color="inherit"
            onClick={(e) => setAnchorEl(e.currentTarget)}
            startIcon={<AccountCircleIcon />}
            sx={{ borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.12)' }}
          >
            Account
          </Button>
        </Stack>
        <Menu anchorEl={anchorEl} open={!!anchorEl} onClose={() => setAnchorEl(null)} sx={{ '& .MuiPaper-root': { borderRadius: 3, minWidth: 220 } }}>
          <Box sx={{ px: 2, py: 1.2 }}>
            <Typography variant="subtitle2" fontWeight={700}>Account</Typography>
            <Typography variant="body2" color="text.secondary">Manage profile and app preferences</Typography>
          </Box>
          <Divider />
          <MenuItem onClick={goToSettings} sx={{ py: 1.2 }}>
            <SettingsIcon sx={{ mr: 1.2, fontSize: 18 }} /> Settings
          </MenuItem>
          <MenuItem onClick={() => { setAnchorEl(null); }} sx={{ py: 1.2 }}>
            <PersonOutlineIcon sx={{ mr: 1.2, fontSize: 18 }} /> Profile
          </MenuItem>
          <MenuItem onClick={openHelp} sx={{ py: 1.2 }}>
            <HelpOutlineIcon sx={{ mr: 1.2, fontSize: 18 }} /> Help & Support
          </MenuItem>
          <Divider />
          <MenuItem onClick={logout} sx={{ py: 1.2, color: 'error.main' }}>
            <LogoutIcon sx={{ mr: 1.2, fontSize: 18 }} /> Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}

