import React from 'react';
import { Box, useTheme, useMediaQuery, CssBaseline } from '@mui/material';
import { Header } from './Header';
import { BottomNavigationBar } from './BottomNavigationBar';

interface PageWrapperProps {
  children: React.ReactNode;
}

export const PageWrapper: React.FC<PageWrapperProps> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Standard heights for AppBar and BottomNavigation, can be themed or dynamically calculated if needed
  // MUI Toolbar default minHeight is 56px on mobile and 64px otherwise.
  // BottomNavigation default height is 56px.
  const headerHeight = isMobile ? 56 : 64; // Approximate header height
  const bottomNavHeight = isMobile ? 56 : 0; // BottomNav only shown on mobile in current BottomNavigationBar.tsx

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <CssBaseline /> {/* Ensures consistent baseline styling */} 
      <Header />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          paddingTop: `${headerHeight}px`, // Space for the fixed Header
          paddingBottom: `${bottomNavHeight}px`, // Space for the fixed BottomNavigationBar
          // Horizontal padding can be added here or within individual pages/features
          paddingX: theme.spacing(isMobile ? 1 : 3),
          overflowY: 'auto', // Allow content to scroll if it exceeds viewport height
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Toolbar component can be used as a spacer if needed, but paddingTop on main Box is often cleaner */}
        {/* <Toolbar /> */}
        {children}
      </Box>
      {isMobile && <BottomNavigationBar />} {/* Conditionally render based on isMobile, or let BottomNavigationBar handle its own visibility */}
    </Box>
  );
};