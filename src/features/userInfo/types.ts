export interface UserInfo {
  id: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  avatarUrl?: string;
  initials?: string; // Could be derived or stored
}

// Example of how initials could be derived if not stored
export interface UseUserInfoReturn {
  user: UserInfo | null;
  isLoading: boolean;
  error: Error | null;
}

export const getInitials = (firstName?: string, lastName?: string): string => {
  let initials = '';
  if (firstName && firstName.length > 0) {
    initials += firstName.charAt(0).toUpperCase();
  }
  if (lastName && lastName.length > 0) {
    initials += lastName.charAt(0).toUpperCase();
  }
  if (!initials && firstName && firstName.length > 1) { // Fallback for single name like 'Leo'
    initials = firstName.charAt(0).toUpperCase();
  }
  return initials || '?'; // Default if no names
};