import { Box, Toolbar, CssBaseline } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <Navbar />
      <Sidebar />
      <Box component="main" sx={{ flexGrow: 1, p: 3, width: '100%', minHeight: '100vh', bgcolor: 'background.default' }}>
        <Toolbar /> 
        <Outlet />
      </Box>
    </Box>
  );
}
