import { useState, useEffect } from 'react';
import type { UserInfo } from '../types';
import { getInitials } from '../types';

// Mock data for now - replace with actual data fetching (e.g., TanStack Query)
const MOCK_USER_ID = 'user-123'; // Assume this comes from auth state

const fetchMockUserInfo = async (userId: string): Promise<UserInfo> => {
  console.log(`Fetching user info for ${userId}...`);
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  const mockData: UserInfo = {
    id: userId,
    firstName: 'Leo',
    lastName: 'Licona',
    email: 'leo.licona@example.com',
    // avatarUrl: 'https://example.com/avatar.jpg', // Optional avatar URL
  };
  return {
    ...mockData,
    initials: getInitials(mockData.firstName, mockData.lastName),
  };
};

export interface UseUserInfoReturn {
  user: UserInfo | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

export const useUserInfo = (): UseUserInfoReturn => {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // In a real app, MOCK_USER_ID would come from an auth hook/store
      const userInfoData = await fetchMockUserInfo(MOCK_USER_ID);
      setUser(userInfoData);
    } catch (e) {
      setError(e instanceof Error ? e : new Error('Failed to fetch user info'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []); // Fetch on mount

  return {
    user,
    isLoading,
    error,
    refetch: fetchData, // Simple refetch for now
  };
};