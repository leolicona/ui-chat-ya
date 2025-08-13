import React from 'react';
import { AppBar, Toolbar, IconButton, Box, useTheme, useMediaQuery, CircularProgress, Typography } from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd'; // Example icon
import { UserAvatar, UserGreeting, useUserInfo } from '../features/userInfo';

export const Header: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const { user, isLoading } = useUserInfo();

  return (
    <AppBar position="fixed" color="transparent" elevation={0} sx={{ backdropFilter: 'blur(10px)', backgroundColor: 'rgba(255,255,255,0.7)' }}>
      <Toolbar sx={{ justifyContent: 'space-between', paddingX: isMobile ? 1 : 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {isLoading ? (
            <CircularProgress size={isMobile ? 24 : 32} sx={{ marginRight: 1 }} />
          ) : (
            <UserAvatar user={user} size={isMobile ? 'small' : 'medium'} />
          )}
          <Box sx={{ marginLeft: 1}}>
            {isLoading && !user ? (
                <Typography variant={isMobile ? 'h6' : 'h5'} component="div" sx={{ fontWeight: 'bold' }}>Cargando...</Typography>
            ) : user ? (
                <UserGreeting user={user} />
            ) : null} 
          </Box>
        </Box>
        <IconButton color="inherit" aria-label="add friend">
          <PersonAddIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
};