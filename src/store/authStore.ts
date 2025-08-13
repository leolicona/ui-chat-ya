import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  // Define flexible user properties, adjust as needed based on BFF response
  id?: string;
  name?: string;
  email?: string;
  // Add any other properties your user object might have
  [key: string]: any; // Allows for additional, unspecified properties
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: (userData) => set({ isAuthenticated: true, user: userData }),
      logout: () => set({ isAuthenticated: false, user: null }),
    }),
    {
      name: 'auth-storage',
    }
  )
);