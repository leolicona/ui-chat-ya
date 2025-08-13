import React from 'react';
import { Avatar, useTheme, useMediaQuery } from '@mui/material';
import type { UserInfo } from '../types'; // Assuming types.ts is in the parent directory
import { getInitials } from '../types';

interface UserAvatarProps {
  user?: UserInfo | null;
  size?: 'small' | 'medium' | 'large'; // Optional size prop
}

export const UserAvatar: React.FC<UserAvatarProps> = ({ user, size = 'medium' }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  let avatarSizePx = 40;
  if (size === 'small') avatarSizePx = isMobile ? 28 : 32;
  if (size === 'large') avatarSizePx = isMobile ? 48 : 56;
  // Default medium size is handled by isMobile check below if not small/large
  if (size === 'medium') avatarSizePx = isMobile ? 32 : 40;

  const initials = user ? getInitials(user.firstName, user.lastName) : '?';
  const avatarUrl = user?.avatarUrl;

  return (
    <Avatar
      sx={{
        bgcolor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        width: avatarSizePx,
        height: avatarSizePx,
        fontSize: avatarSizePx / 2, // Adjust font size based on avatar size
      }}
      src={avatarUrl}
      alt={user?.firstName ? `Avatar de ${user.firstName}` : 'Avatar de usuario'}
    >
      {!avatarUrl ? initials : undefined}
    </Avatar>
  );
};