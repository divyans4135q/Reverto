import { 
  Drawer, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText, 
  Box,
  Toolbar,
  Typography,
  Divider
} from '@mui/material';
import { 
  Dashboard as DashboardIcon,
  AssignmentReturn as ReturnIcon,
  TwoWheeler as RiderIcon,
  Store as SellerIcon,
  Hub as HubIcon,
  AttachMoney as FinanceIcon,
  SupportAgent as SupportIcon,
  Settings as SettingsIcon,
  Campaign as PromoIcon
} from '@mui/icons-material';
import { useLocation, useNavigate } from 'react-router-dom';

const drawerWidth = 240;

const menuItems = [
  { text: 'Overview Analytics', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Return Orders', icon: <ReturnIcon />, path: '/returns' },
  { text: 'Rider Management', icon: <RiderIcon />, path: '/riders' },
  { text: 'Seller Management', icon: <SellerIcon />, path: '/sellers' },
  { text: 'Courier Hub', icon: <HubIcon />, path: '/hubs' },
  { text: 'Finance & Payouts', icon: <FinanceIcon />, path: '/finance' },
  { text: 'Support Center', icon: <SupportIcon />, path: '/support' },
  { text: 'Notifications', icon: <PromoIcon />, path: '/notifications' },
  { text: 'Settings', icon: <SettingsIcon />, path: '/settings' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
      }}
    >
      <Toolbar>
         <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
            FlipBack Admin
          </Typography>
      </Toolbar>
      <Divider />
      <Box sx={{ overflow: 'auto' }}>
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton 
                selected={location.pathname === item.path}
                onClick={() => navigate(item.path)}
              >
                <ListItemIcon sx={{ color: location.pathname === item.path ? 'primary.main' : 'inherit' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>
    </Drawer>
  );
}
