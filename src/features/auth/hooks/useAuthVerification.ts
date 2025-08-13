import { useState, useEffect, useCallback } from 'react';
import { useAuthStore } from '../../../store/authStore';

interface VerificationResponse {
  success: boolean;
  userId?: string;
  message?: string;
}

interface UseAuthVerificationProps {
  onSuccess?: (userId: string) => void;
  onError?: (error: string) => void;
}

interface UseAuthVerificationReturn {
  isVerifying: boolean;
  verificationError: string | null;
  verifyToken: (token: string) => Promise<void>;
  extractTokenFromUrl: () => string | null;
  clearError: () => void;
}

const BFF_BASE_URL = 'https://bff-api.leolicona-dev.workers.dev';

export const useAuthVerification = ({
  onSuccess,
  onError
}: UseAuthVerificationProps = {}): UseAuthVerificationReturn => {
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState<string | null>(null);
  const { login } = useAuthStore();

  const extractTokenFromUrl = useCallback((): string | null => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token') || urlParams.get('verificationToken');
    
    // Also check hash parameters
    if (!token && window.location.hash) {
      const hashParams = new URLSearchParams(window.location.hash.substring(1));
      return hashParams.get('token') || hashParams.get('verificationToken');
    }
    
    return token;
  }, []);

  const verifyToken = useCallback(async (verificationToken: string): Promise<void> => {
    if (!verificationToken.trim()) {
      const error = 'Verification token is required';
      setVerificationError(error);
      onError?.(error);
      return;
    }

    setIsVerifying(true);
    setVerificationError(null);

    try {
      const response = await fetch(`${BFF_BASE_URL}/bff/auth/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Important for HttpOnly cookies
        body: JSON.stringify({
          verificationToken
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || `Verification failed: ${response.status}`);
      }

      const data: VerificationResponse = await response.json();
      
      if (data.success && data.userId) {
        // Update auth store with authenticated state
        // Note: We don't store sensitive tokens in the client state
        // The BFF handles secure HttpOnly cookies
        login({ 
          name: 'User', // This will be updated when we fetch the profile
          email: '' // This will be updated when we fetch the profile
        });
        
        onSuccess?.(data.userId);
      } else {
        throw new Error(data.message || 'Verification failed');
      }
    } catch (error) {
      const errorMessage = error instanceof Error 
        ? error.message 
        : 'An unexpected error occurred during verification';
      
      setVerificationError(errorMessage);
      onError?.(errorMessage);
    } finally {
      setIsVerifying(false);
    }
  }, [login, onSuccess, onError]);

  const clearError = useCallback(() => {
    setVerificationError(null);
  }, []);

  // Auto-verify if token is present in URL on mount
  useEffect(() => {
    const token = extractTokenFromUrl();
    if (token) {
      verifyToken(token);
      
      // Clean up URL after extracting token
      const url = new URL(window.location.href);
      url.searchParams.delete('token');
      url.searchParams.delete('verificationToken');
      url.hash = '';
      window.history.replaceState({}, document.title, url.toString());
    }
  }, [extractTokenFromUrl, verifyToken]);

  return {
    isVerifying,
    verificationError,
    verifyToken,
    extractTokenFromUrl,
    clearError
  };
};