import { useState, useCallback } from 'react';
import { buildAuthWhatsAppUrl, validatePhoneNumber, WHATSAPP_CONFIG } from '../../../config/whatsapp';

interface UsePhoneAuthProps {
  onSuccess?: (phoneNumber: string) => void;
  onError?: (error: string) => void;
  redirectDelay?: number;
}

interface UsePhoneAuthReturn {
  phoneNumber: string;
  isValid: boolean;
  isSubmitting: boolean;
  showSuccess: boolean;
  error: string | null;
  setPhoneNumber: (phone: string) => void;
  handleContinue: () => void;
  resetState: () => void;
}

export const usePhoneAuth = ({
  onSuccess,
  onError,
  redirectDelay = WHATSAPP_CONFIG.REDIRECT_DELAY
}: UsePhoneAuthProps = {}): UsePhoneAuthReturn => {
  const [phoneNumber, setPhoneNumberState] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Validate phone number in real-time
  const isValid = phoneNumber.trim() !== '' && validatePhoneNumber(phoneNumber);

  const setPhoneNumber = useCallback((phone: string) => {
    setPhoneNumberState(phone);
    // Clear error when user starts typing
    if (error) {
      setError(null);
    }
  }, [error]);

  const handleContinue = useCallback(() => {
    if (!phoneNumber.trim()) {
      setError('Please enter your phone number');
      onError?.('Please enter your phone number');
      return;
    }

    if (!validatePhoneNumber(phoneNumber)) {
      setError('Please enter a valid phone number');
      onError?.('Please enter a valid phone number');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Build WhatsApp URL with user's phone number
      const whatsappUrl = buildAuthWhatsAppUrl(phoneNumber);
      
      // Show success state
      setShowSuccess(true);
      
      // Call success callback
      onSuccess?.(phoneNumber);
      
      // Redirect to WhatsApp after delay
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        setIsSubmitting(false);
      }, redirectDelay);
      
    } catch (err) {
      const errorMessage = 'Failed to redirect to WhatsApp. Please try again.';
      setError(errorMessage);
      setIsSubmitting(false);
      setShowSuccess(false);
      onError?.(errorMessage);
    }
  }, [phoneNumber, onSuccess, onError, redirectDelay]);

  const resetState = useCallback(() => {
    setIsSubmitting(false);
    setShowSuccess(false);
    setError(null);
  }, []);

  return {
    phoneNumber,
    isValid,
    isSubmitting,
    showSuccess,
    error,
    setPhoneNumber,
    handleContinue,
    resetState
  };
};