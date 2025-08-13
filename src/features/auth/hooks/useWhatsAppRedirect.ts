import { useState } from 'react';
import { WHATSAPP_CONFIG, buildRegistrationMessage, buildWhatsAppUrl } from '../../../config/whatsapp';

interface UseWhatsAppRedirectProps {
  phoneNumber?: string;
  delay?: number;
}

interface UseWhatsAppRedirectReturn {
  isSubmitting: boolean;
  showSuccess: boolean;
  redirectToWhatsApp: (name: string, userPhone?: string) => void;
  resetState: () => void;
}

export const useWhatsAppRedirect = ({
  phoneNumber = WHATSAPP_CONFIG.BUSINESS_PHONE_NUMBER,
  delay = WHATSAPP_CONFIG.REDIRECT_DELAY
}: UseWhatsAppRedirectProps = {}): UseWhatsAppRedirectReturn => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const redirectToWhatsApp = (name: string, userPhone?: string) => {
    if (!name.trim()) {
      return;
    }
    
    setIsSubmitting(true);
    
    const message = buildRegistrationMessage(name, userPhone);
    const whatsappUrl = buildWhatsAppUrl(phoneNumber, message);
    
    // Show success message
    setShowSuccess(true);
    
    // Redirect to WhatsApp after a short delay
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setIsSubmitting(false);
    }, delay);
  };

  const resetState = () => {
    setIsSubmitting(false);
    setShowSuccess(false);
  };

  return {
    isSubmitting,
    showSuccess,
    redirectToWhatsApp,
    resetState
  };
};