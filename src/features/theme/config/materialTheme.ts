// src/theme/materialTheme.ts

import { createTheme, type ThemeOptions } from '@mui/material/styles';

// 1. FONT DECLARATION (Ensure Plus Jakarta Sans is linked in your index.html)
const FONT_FAMILY = [
  'Plus Jakarta Sans',
  'system-ui',
  '-apple-system',
  'BlinkMacSystemFont',
  '"Segoe UI"',
  'Roboto', // Fallback
  '"Helvetica Neue"',
  'Arial',
  'sans-serif',
].join(',');

// 2. NEW MATERIAL 3 COLOR PALETTES
const palette = {
  light: {
    primary: '#006A60',
    onPrimary: '#FFFFFF',
    primaryContainer: '#9CF2E5',
    onPrimaryContainer: '#00201C',
    secondary: '#4A635F',
    onSecondary: '#FFFFFF',
    secondaryContainer: '#CDE8E3',
    onSecondaryContainer: '#05201C',
    tertiary: '#47617A',
    onTertiary: '#FFFFFF',
    tertiaryContainer: '#CFE5FF',
    onTertiaryContainer: '#001D32',
    error: '#BA1A1A',
    onError: '#FFFFFF',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#410002',
    background: '#F4FCFA',
    onBackground: '#161D1C',
    surface: '#F4FCFA',
    onSurface: '#161D1C',
    surfaceVariant: '#DAE5E2',
    onSurfaceVariant: '#3F4947',
    outline: '#6F7977',
    outlineVariant: '#BFC9C6',
  },
  dark: {
    primary: '#80D5C9',
    onPrimary: '#003731',
    primaryContainer: '#005048',
    onPrimaryContainer: '#9CF2E5',
    secondary: '#B1CCC6',
    onSecondary: '#1C3531',
    secondaryContainer: '#334B47',
    onSecondaryContainer: '#CDE8E3',
    tertiary: '#B1C9E7',
    onTertiary: '#183349',
    tertiaryContainer: '#2F4961',
    onTertiaryContainer: '#CFE5FF',
    error: '#FFB4AB',
    onError: '#690005',
    errorContainer: '#93000A',
    onErrorContainer: '#FFDAD6',
    background: '#0E1514',
    onBackground: '#DFE3E1',
    surface: '#0E1514',
    onSurface: '#DFE3E1',
    surfaceVariant: '#3F4947',
    onSurfaceVariant: '#BFC9C6',
    outline: '#899391',
    outlineVariant: '#3F4947',
  }
};

// 3. THEME CREATION FUNCTION
const createMaterialTheme = (mode: 'light' | 'dark') => {
  const colors = palette[mode];

  const themeOptions: ThemeOptions = {
    palette: {
      mode,
      primary: { main: colors.primary, contrastText: colors.onPrimary },
      secondary: { main: colors.secondary, contrastText: colors.onSecondary },
      tertiary: { main: colors.tertiary, contrastText: colors.onTertiary },
      error: { main: colors.error, contrastText: colors.onError },
      background: { default: colors.background, paper: colors.surface },
      text: { primary: colors.onSurface, secondary: colors.onSurfaceVariant },
      divider: colors.outline,
    },
    // 4. TYPOGRAPHY & SPACING
    typography: {
      fontFamily: FONT_FAMILY,
      // M3 Type Scale
      h1: { fontFamily: FONT_FAMILY, fontSize: '2.25rem', fontWeight: 400, lineHeight: 1.22 }, // Display Small
      h2: { fontFamily: FONT_FAMILY, fontSize: '1.75rem', fontWeight: 400, lineHeight: 1.28 }, // Headline Large
      h3: { fontFamily: FONT_FAMILY, fontSize: '1.5rem', fontWeight: 400, lineHeight: 1.33 },   // Headline Medium
      h4: { fontFamily: FONT_FAMILY, fontSize: '1.25rem', fontWeight: 500, lineHeight: 1.4 },  // Title Large
      h5: { fontFamily: FONT_FAMILY, fontSize: '1rem', fontWeight: 500, lineHeight: 1.5 },     // Title Medium
      h6: { fontFamily: FONT_FAMILY, fontSize: '0.875rem', fontWeight: 500, lineHeight: 1.57 }, // Title Small
      body1: { fontFamily: FONT_FAMILY, fontSize: '1rem', fontWeight: 400, lineHeight: 1.5 },    // Body Large
      body2: { fontFamily: FONT_FAMILY, fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.43 },// Body Medium
      button: { fontFamily: FONT_FAMILY, fontSize: '0.875rem', fontWeight: 500, lineHeight: 1.43, letterSpacing: '0.01em', textTransform: 'none' },
      caption: { fontFamily: FONT_FAMILY, fontSize: '0.75rem', fontWeight: 400, lineHeight: 1.33 },
    },
    // 5. SHAPE SCALE
    shape: {
      borderRadius: 12, // Default, will be overridden by components
    },
    // 6. COMPONENT OVERRIDES
    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 12, // Medium radius
            padding: '10px 24px',
          },
          contained: {
            boxShadow: 'none',
            '&:hover': { boxShadow: 'none' },
          },
        },
      },
      MuiCard: {
        defaultProps: {
          variant: 'outlined'
        },
        styleOverrides: {
          root: {
            borderRadius: 16, // Large radius
            borderColor: colors.outline,
            background: colors.surface
          },
        },
      },
      MuiTextField: {
        defaultProps: {
          variant: 'outlined',
        },
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12, // Medium radius
            },
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: colors.surface,
            color: colors.onSurface,
            boxShadow: 'none',
            // Add a border on scroll (can be controlled via state in component)
            // borderBottom: `1px solid ${colors.outline}`,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 4, // Extra Small radius
          }
        }
      }
    },
  };

  return createTheme(themeOptions);
};

export const lightTheme = createMaterialTheme('light');
export const darkTheme = createMaterialTheme('dark');

// Extend the theme interface to include tertiary colors for better TypeScript support
declare module '@mui/material/styles' {
  interface Palette {
    tertiary: Palette['primary'];
  }
  interface PaletteOptions {
    tertiary?: PaletteOptions['primary'];
  }
}