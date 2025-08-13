import React from 'react';
import { IconButton } from '@mui/material';
import type { SxProps, Theme } from '@mui/material';
import { LightMode, DarkMode } from '@mui/icons-material';
import { useTheme } from '../providers/ThemeProvider';

type ThemeToggleProps = {
  sx?: SxProps<Theme>;
};

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ sx }) => {
  const { mode, toggleTheme } = useTheme();

  return (
    <IconButton
      onClick={toggleTheme}
      aria-label="Toggle theme"
      sx={{
        minWidth: '355px',
        minHeight: '36px',
        ...sx
      }}
    >
      {mode === 'dark' ? <LightMode /> : <DarkMode />}
    </IconButton>
  );
};