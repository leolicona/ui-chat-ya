import React from 'react';
import { Typography, useTheme, useMediaQuery } from '@mui/material';
import type { UserInfo } from '../types';

interface UserGreetingProps {
  user?: UserInfo | null;
}

export const UserGreeting: React.FC<UserGreetingProps> = ({ user }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const greetingName = user?.firstName || 'Usuario'; // Default to 'Usuario' if no name

  return (
    <Typography 
      variant={isMobile ? 'h6' : 'h5'} 
      component="div" 
      sx={{ 
        fontWeight: 'bold',
        // Potentially add some margin if it's standalone, or let parent control spacing
        // marginLeft: 1, // Example if it's typically next to an avatar
      }}
    >
      Hola, {greetingName}!
    </Typography>
  );
};