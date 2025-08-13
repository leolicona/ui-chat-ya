import React from 'react';
import { BottomNavigation, BottomNavigationAction, Paper, useTheme, useMediaQuery } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import PersonIcon from '@mui/icons-material/Person';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { useNavigate, useLocation } from 'react-router-dom';

interface NavItem {
  label: string;
  value: string;
  icon: React.ReactElement;
  path: string;
}

const navItems: NavItem[] = [
  { label: 'Inicio', value: 'home', icon: <HomeIcon />, path: '/dashboard' }, // Assuming '/dashboard' is home
  { label: 'Escanear', value: 'scan', icon: <QrCodeScannerIcon />, path: '/scan' },
  { label: 'Perfil', value: 'profile', icon: <PersonIcon />, path: '/profile' },
  { label: 'Más', value: 'more', icon: <MoreHorizIcon />, path: '/more' },
];

export const BottomNavigationBar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const location = useLocation();

  // Determine the current active value based on the path
  const currentNavValue = navItems.find(item => location.pathname.startsWith(item.path))?.value || 'home';
  const [value, setValue] = React.useState(currentNavValue);

  React.useEffect(() => {
    const activeItem = navItems.find(item => location.pathname.startsWith(item.path));
    if (activeItem) {
      setValue(activeItem.value);
    }
  }, [location.pathname]);

  const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
    const selectedItem = navItems.find(item => item.value === newValue);
    if (selectedItem) {
      navigate(selectedItem.path);
    }
  };

  // On larger screens, this component might be hidden or transformed into a sidebar.
  // For now, we'll just render it at the bottom for mobile, and it won't be visible on larger screens
  // if PageWrapper handles its visibility based on screen size.
  // Alternatively, it could always render and rely on CSS to hide if not isMobile.

  if (!isMobile) {
    // Or return a different layout for desktop, like a sidebar
    // For this example, we'll just not render it on non-mobile to keep it simple.
    // The PageWrapper will need to adjust its bottom padding accordingly.
    return null; 
  }

  return (
    <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: theme.zIndex.appBar }} elevation={3}>
      <BottomNavigation
        showLabels
        value={value}
        onChange={handleChange}
      >
        {navItems.map((item) => (
          <BottomNavigationAction key={item.value} label={item.label} value={item.value} icon={item.icon} />
        ))}
      </BottomNavigation>
    </Paper>
  );
};