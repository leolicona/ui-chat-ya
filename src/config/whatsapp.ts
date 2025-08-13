// WhatsApp configuration constants
export const WHATSAPP_CONFIG = {
  // Default phone number for WhatsApp contact (business number)
  BUSINESS_PHONE_NUMBER: '+15551509646',
  
  // Default delay before redirecting to WhatsApp (in milliseconds)
  REDIRECT_DELAY: 1500,
  
  // Message templates
  MESSAGES: {
    // Authentication message template
    AUTH_MESSAGE: 'Hola, me gustaría crear una cuenta para unirme a Chat Ya!.',
    
    // Registration message template
    REGISTRATION_BASE: 'Hola, soy {name} y me gustaría registrarme en Chat Ya!.',
    
    // Phone number addition template
    PHONE_ADDITION: ' Mi teléfono es {phone}.',
  },
  
  // WhatsApp URL template
  URL_TEMPLATE: 'https://wa.me/{phone}?text={message}',
} as const;

// Helper function to build the authentication message
export const buildAuthMessage = (): string => {
  return WHATSAPP_CONFIG.MESSAGES.AUTH_MESSAGE;
};

// Helper function to build the complete registration message
export const buildRegistrationMessage = (name: string, userPhone?: string): string => {
  const baseMessage = WHATSAPP_CONFIG.MESSAGES.REGISTRATION_BASE.replace('{name}', name);
  const phoneMessage = userPhone 
    ? WHATSAPP_CONFIG.MESSAGES.PHONE_ADDITION.replace('{phone}', userPhone)
    : '';
  
  return `${baseMessage}${phoneMessage}`;
};

// Helper function to build the WhatsApp URL for authentication
export const buildAuthWhatsAppUrl = (_userPhoneNumber: string): string => {
  // const cleanPhone = userPhoneNumber.replace(/[^\d]/g, '');
  const message = buildAuthMessage();
  return buildWhatsAppUrl(WHATSAPP_CONFIG.BUSINESS_PHONE_NUMBER, message);
};

// Helper function to build the WhatsApp URL
export const buildWhatsAppUrl = (phoneNumber: string, message: string): string => {
  const cleanPhone = phoneNumber.replace(/[^\d]/g, '');
  return WHATSAPP_CONFIG.URL_TEMPLATE
    .replace('{phone}', cleanPhone)
    .replace('{message}', encodeURIComponent(message));
};

// Phone number validation
export const validatePhoneNumber = (phone: string): boolean => {
  // Remove all non-digit characters
  const cleanPhone = phone.replace(/[^\d]/g, '');
  
  // Check if it's between 10-15 digits (international standard)
  return cleanPhone.length >= 10 && cleanPhone.length <= 15;
};

// Format phone number for display
export const formatPhoneNumber = (phone: string): string => {
  const cleanPhone = phone.replace(/[^\d]/g, '');
  
  // Basic formatting for US numbers (can be extended for international)
  if (cleanPhone.length === 10) {
    return `(${cleanPhone.slice(0, 3)}) ${cleanPhone.slice(3, 6)}-${cleanPhone.slice(6)}`;
  }
  
  return phone;
};