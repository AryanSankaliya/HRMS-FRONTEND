import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Box,
  Typography,
  Divider
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PersonIcon from '@mui/icons-material/Person';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import DateRangeIcon from '@mui/icons-material/DateRange';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PeopleIcon from '@mui/icons-material/People';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const employeeMenu = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/employee' },
    { text: 'Profile', icon: <PersonIcon />, path: '/employee/profile' },
    { text: 'Attendance', icon: <CalendarTodayIcon />, path: '/employee/attendance' },
    { text: 'Leave', icon: <DateRangeIcon />, path: '/employee/leave' },
    { text: 'Payroll', icon: <AttachMoneyIcon />, path: '/employee/payroll' },
  ];

  const adminMenu = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/admin' },
    { text: 'Attendance', icon: <CalendarTodayIcon />, path: '/admin/attendance' },
    { text: 'Leave Approval', icon: <CheckCircleIcon />, path: '/admin/leave-approval' },
    { text: 'Payroll', icon: <AttachMoneyIcon />, path: '/admin/payroll' },
  ];

  const menuItems = user?.role === 'admin' ? adminMenu : employeeMenu;

  if (!user) return null;

  return (
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: 'none', md: 'block' },
        width: 240,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: 240,
          boxSizing: 'border-box',
          mt: 8,
          borderRight: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper'
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography variant="subtitle1" fontWeight="600">
          Navigation
        </Typography>
      </Box>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              component={Link}
              to={item.path}
              selected={location.pathname === item.path}
              sx={{
                borderRadius: 1,
                mx: 1,
                mb: 0.5,

                '&.Mui-selected': {
                  bgcolor: 'primary.main',
                  color: '#fff',

                  '& .MuiListItemIcon-root': {
                    color: '#fff',
                  },

                  '& .MuiListItemText-primary': {
                    color: '#fff',
                    fontWeight: 600,
                  },

                  '&:hover': {
                    bgcolor: 'primary.dark',
                  },
                },
              }}
            >

              <ListItemIcon sx={{ minWidth: 40, color: 'inherit' }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;