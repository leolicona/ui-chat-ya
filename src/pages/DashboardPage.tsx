import React from 'react';
import { PageWrapper } from '../layout/PageWrapper';
import { Box, Typography, Paper, useTheme, useMediaQuery } from '@mui/material';

export const DashboardPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <PageWrapper>
      <Box sx={{ padding: isMobile ? 2 : 3 }}>
        {/* Placeholder for Points Summary Feature */}
        <Paper 
          elevation={3} 
          sx={{ 
            padding: isMobile ? 2 : 3,
            marginBottom: isMobile ? 2 : 3,
            // Example of responsive styling for the card itself
            // You might have a dedicated component for this card
          }}
        >
          <Typography variant={isMobile ? 'h6' : 'h5'} gutterBottom>
            Mis Puntos
          </Typography>
          <Box 
            sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between',
              flexDirection: isMobile ? 'column' : 'row',
            }}
          >
            <Typography variant={isMobile ? 'h3' : 'h2'} component="div" sx={{ fontWeight: 'bold', color: theme.palette.primary.main }}>
              325
            </Typography>
            {/* This button would eventually trigger a redeem action */}
            {/* <Button variant="contained" size={isMobile ? 'small' : 'medium'}>Redimir</Button> */}
            <Typography variant="caption" sx={{ marginTop: isMobile ? 1 : 0 }}>
              ¡Sigue acumulando!
            </Typography>
          </Box>
        </Paper>

        {/* Placeholder for Recent Movements Feature */}
        <Paper 
          elevation={3} 
          sx={{ 
            padding: isMobile ? 2 : 3,
            // Example of responsive styling
          }}
        >
          <Typography variant={isMobile ? 'h6' : 'h5'} gutterBottom>
            Movimientos Recientes
          </Typography>
          <Typography sx={{ fontStyle: 'italic', color: theme.palette.text.secondary }}>
            (Próximamente: Aquí verás tus últimas transacciones)
          </Typography>
          {/* This would be a list or table of recent movements */}
        </Paper>
        
        {/* You can add more feature placeholders or actual features here */}
        {/* e.g., <PromotionsFeature /> */}
        {/* e.g., <NearbyStoresFeature /> */}
      </Box>
    </PageWrapper>
  );
};