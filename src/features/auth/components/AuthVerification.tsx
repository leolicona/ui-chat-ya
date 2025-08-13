import React from 'react';
import { Box, Typography, CircularProgress, Alert, Container } from '@mui/material';
import { useVerification } from '../hooks/useVerification';

const AuthVerification: React.FC = () => {
  const { isLoading, error, successMessage } = useVerification();
  return (
    <Container component="main" maxWidth="xs" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          p: 3,
        }}
      >
        <Typography component="h1" variant="h5" gutterBottom>
          Verifying your account
        </Typography>
        {isLoading && <CircularProgress sx={{ mt: 2 }} />}
        {error && (
          <Alert severity="error" sx={{ mt: 2, width: '100%' }}>
            {error}
          </Alert>
        )}
        {successMessage && (
          <Alert severity="success" sx={{ mt: 2, width: '100%' }}>
            {successMessage}
          </Alert>
        )}
      </Box>
    </Container>
  );
};

export default AuthVerification;