import { useState, useCallback, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../../store/authStore';

const BFF_BASE_URL = 'https://tourist-guide-service.leolicona-dev.workers.dev';

interface VerificationResponse {
  // Define the expected structure of the success response body
  // For example: user: { id: string; email: string; name: string; }
  message?: string;
  // Add other potential user fields
}

export const useVerification = () => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { login, logout } = useAuthStore();

  const verifyToken = useCallback(async (token: string) => {
    setIsLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await fetch(`${BFF_BASE_URL}/auth/verify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token }),
      });

      const data: VerificationResponse = await response.json();
      if (response.ok) {
        // Assuming the BFF sets HttpOnly cookies for session and refresh tokens
        // And returns user info or a success message in the body
        login(data); // Pass user data to auth store if available
        setSuccessMessage(data.message || 'Verification successful! Redirecting...');
        // Redirect to dashboard after a short delay to show success message
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        let errorMessage = `Verification failed: ${response.status}`;
        if (data && data.message) {
          errorMessage = data.message;
        }
        setError(errorMessage);
        if (response.status === 401) {
          // Handle expired or invalid token, e.g., prompt to request new token
          // For now, just logging out if there was a previous session
          logout();
        }
      }
    } catch (err) {
      console.error('Verification request error:', err);
      setError('An unexpected error occurred during verification.');
      logout(); // Ensure clean state on unexpected error
    }
    setIsLoading(false);
  }, [navigate, login, logout]);

  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const token = queryParams.get('token');

    if (token) {
      verifyToken(token);
    } else {
      setError('No verification token found in URL.');
      setIsLoading(false);
      setTimeout(() => navigate('/login'), 3000);
    }
  }, [location.search, verifyToken]);

  return { isLoading, error, successMessage };
};