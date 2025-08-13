import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Alert,
  CircularProgress,
  InputAdornment,
  Backdrop,
  useTheme,
  useMediaQuery
} from '@mui/material';
import { Phone as PhoneIcon, WhatsApp as WhatsAppIcon, CheckCircle as CheckCircleIcon } from '@mui/icons-material';
import { usePhoneAuth } from '../hooks/usePhoneAuth'; // Adjusted path
// import { useAuthVerification } from '../hooks/useAuthVerification'; // Adjusted path - Keep commented or remove
import { useAuthStore } from '../../../store/authStore';

export const LoginScreen: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const {
    phoneNumber,
    isValid,
    isSubmitting,
    showSuccess,
    error,
    setPhoneNumber,
    handleContinue
  } = usePhoneAuth({
    onSuccess: (phone) => {
      console.log('Phone authentication initiated for:', phone);
      // Potentially navigate to verification page or handle next step
    },
    onError: (error) => {
      console.error('Phone authentication error:', error);
    }
  });

 /*  const {
    isVerifying, // This would come from useAuthVerification if used
    verificationError
  } = useAuthVerification({
    onSuccess: (userId) => {
      console.log('Verification successful for user:', userId);
      // Navigation or further actions would happen here, likely driven by a higher-order component or router logic
    },
    onError: (error) => {
      console.error('Verification error:', error);
    }
  }); */

  // Redirect to dashboard if already authenticated (This might be handled by the router or a parent component)
  useEffect(() => {
    if (isAuthenticated) { // Simplified: only checks isAuthenticated
      // Consider if navigation here is appropriate or should be handled by AppRouter/ProtectedRoutes
      // navigate('/dashboard'); // Removed direct navigation based on profile loading
    }
  }, [isAuthenticated, navigate]);

  // Show loading state (Simplified: primarily for phone auth submission)
  const isProcessing = isSubmitting; // Processing status message
  const processingMessage = isSubmitting 
    ? 'Sending authentication request...' 
    : ''; // Was: isVerifying ? 'Verifying...' : isLoadingProfile ? 'Loading profile...' : '';

  return (
    <>
      {/* Processing Backdrop */}
      <Backdrop
        sx={{ 
          color: '#fff', 
          zIndex: (theme) => theme.zIndex.drawer + 1,
          flexDirection: 'column',
          gap: 2
        }}
        open={isProcessing}
      >
        <CircularProgress color="inherit" size={60} />
        <Typography variant="h6" textAlign="center">
          {processingMessage}
        </Typography>
        <Typography variant="body2" textAlign="center" sx={{ opacity: 0.8 }}>
          Please wait while we complete your authentication
        </Typography>
      </Backdrop>

      <Box sx={{ 
        minHeight: '100vh',
        minWidth: '350px',
        bgcolor: 'background.default',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)',
        backdropFilter: 'blur(10px)',
        overflow: 'auto'
      }}>  
      <Container 
        maxWidth={false}
        sx={{
          maxWidth: { xs: '100%', sm: '480px', md: '520px' },
          minWidth: '350px',
          width: '100%',
          px: { xs: 2, sm: 3, md: 4 }
        }}
      >
        {/* Main Content */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            px: { xs: 1, sm: 2, md: 3 },
            py: { xs: 4, sm: 6, md: 8 },
            width: '100%'
          }}
        >
          {/* Login Card */}
          <Box
            sx={{
              width: '100%',
              maxWidth: { xs: '100%', sm: 400, md: 420 },
              minWidth: '300px',
              bgcolor: 'background.paper',
              borderRadius: { xs: 2, sm: 3 },
              boxShadow: { 
                xs: '0 4px 16px rgba(0,0,0,0.08)', 
                sm: '0 8px 32px rgba(0,0,0,0.1)' 
              },
              p: { xs: 2.5, sm: 3, md: 4 },
              textAlign: 'center',
             // border: '1px solid',
              // borderColor: 'divider',
              mx: 'auto'
            }}
          >
           
            {/* Title */}
            <Typography
              variant={isMobile ? "h5" : "h4"}
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 600,
                color: 'text.primary',
                mb: 1,
                fontSize: { xs: '1.5rem', sm: '2rem', md: '2.125rem' }
              }}
            >
              Chat Ya!
            </Typography>

            {/* Subtitle */}
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                mb: { xs: 3, sm: 4 },
                lineHeight: 1.6,
                fontSize: { xs: '0.875rem', sm: '1rem' },
                px: { xs: 0, sm: 1 }
              }}
            >
              Enter your phone number to continue with WhatsApp authentication
            </Typography>

            {/* Phone Input Form */}
            <Box component="form" onSubmit={(event: React.FormEvent) => {
              event.preventDefault();
              if (isValid && !isSubmitting && !isProcessing) {
                handleContinue();
              }
            }} sx={{ 
              width: '100%', 
              mb: { xs: 3, sm: 4 },
              px: { xs: 0, sm: 1 }
            }}>
              <TextField
                fullWidth
                label="Phone Number"
                value={phoneNumber}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhoneNumber(e.target.value)}
                placeholder="Enter your phone"
                variant="outlined"
                error={!!error}
                helperText={error}
                disabled={isSubmitting || showSuccess}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PhoneIcon sx={{ 
                        color: 'text.secondary',
                        fontSize: { xs: 20, sm: 24 }
                      }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: { xs: 2.5, sm: 3 },
                  '& .MuiOutlinedInput-root': {
                    borderRadius: { xs: 1.5, sm: 2 },
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                    minHeight: { xs: '48px', sm: '56px' },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'primary.main',
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderWidth: 2,
                    },
                  },
                  '& .MuiInputLabel-root': {
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                  },
                  '& .MuiFormHelperText-root': {
                    fontSize: { xs: '0.75rem', sm: '0.875rem' },
                  }
                }}
              />

              {/* Submit Button */}
              <Button
                type="submit"
                fullWidth
                variant="outlined"
                size="large"
                disabled={!isValid || isSubmitting || isProcessing}
                startIcon={
                  isSubmitting ? (
                    <CircularProgress size={isMobile ? 18 : 20} color="inherit" />
                  ) : showSuccess ? (
                    <CheckCircleIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />
                  ) : (
                    <WhatsAppIcon sx={{ fontSize: { xs: 18, sm: 20 } }} />
                  )
                }
                sx={{
                  py: { xs: 1.25, sm: 1.5 },
                  borderRadius: { xs: 1.5, sm: 2 },
                  fontSize: { xs: '0.875rem', sm: '1rem' },
                  fontWeight: 600,
                  textTransform: 'none',
                  minHeight: { xs: '44px', sm: '48px' },
                  boxShadow: '0 4px 14px 0 rgba(0,118,255,0.39)',
                  '&:hover': {
                    boxShadow: '0 6px 20px rgba(0,118,255,0.23)',
                    transform: 'translateY(-1px)',
                  },
                  '&:disabled': {
                    opacity: 0.7,
                  },
                }}
              >
                {isSubmitting || isProcessing
                  ? 'Connecting...'
                  : showSuccess
                  ? 'Sent!'
                  : 'Continue with WhatsApp'
                }
              </Button>
            </Box>

            {/* Success Message */}
            {showSuccess && (
              <Alert 
                severity="success" 
                icon={<CheckCircleIcon sx={{ fontSize: 20 }} />}
                sx={{ 
                  mb: 4,
                  borderRadius: 3,
                  backgroundColor: 'rgba(76, 175, 80, 0.1)',
                  color: 'success.dark',
                  border: '1px solid rgba(76, 175, 80, 0.2)',
                  backdropFilter: 'blur(10px)',
                  '& .MuiAlert-message': {
                    fontSize: '0.9rem',
                    fontWeight: 500
                  },
                  '& .MuiAlert-icon': {
                    color: 'success.main'
                  }
                }}
              >
                {'Verification code sent! Redirecting to WhatsApp...'} 
              </Alert>
            )}

            {/* Footer Text */}
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{
                textAlign: 'center',
                lineHeight: 1.6,
                opacity: 0.8,
                fontSize: { xs: '0.75rem', sm: '0.875rem' },
                px: { xs: 0, sm: 1 }
              }}
            >
              We'll send you a verification message via WhatsApp
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
    </>
  );
};