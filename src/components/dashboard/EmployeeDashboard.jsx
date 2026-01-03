import { Grid, Box, Typography, Card, CardContent, Button, Paper } from '@mui/material';
import { Link } from 'react-router-dom';
import PersonIcon from '@mui/icons-material/Person';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import DateRangeIcon from '@mui/icons-material/DateRange';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import NotificationsIcon from '@mui/icons-material/Notifications';
import DashboardCard from './DashboardCard';
import { useAuth } from '../../contexts/AuthContext';

const EmployeeDashboard = () => {
  const { user } = useAuth();

  const quickActions = [
    {
      title: 'My Profile',
      description: 'View and update personal information',
      icon: <PersonIcon />,
      link: 'profile',
      color: '#1976d2'
    },
    {
      title: 'Attendance',
      description: 'Check in/out and view records',
      icon: <CalendarTodayIcon />,
      link: 'attendance',
      color: '#dc004e'
    },
    {
      title: 'Leave Management',
      description: 'Apply for leave and track status',
      icon: <DateRangeIcon />,
      link: 'leave',
      color: '#2e7d32'
    },
    {
      title: 'Payroll',
      description: 'View salary details and payslips',
      icon: <AttachMoneyIcon />,
      link: 'payroll',
      color: '#ed6c02'
    }
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="600" gutterBottom>
          Welcome back, {user?.name || 'Employee'}!
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here's your overview for today
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Present Days
              </Typography>
              <Typography variant="h4" fontWeight="600">
                18
              </Typography>
              <Typography variant="caption" color="text.secondary">
                This month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Leave Balance
              </Typography>
              <Typography variant="h4" fontWeight="600">
                12
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Days remaining
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Next Payday
              </Typography>
              <Typography variant="h4" fontWeight="600">
                Mar 30
              </Typography>
              <Typography variant="caption" color="text.secondary">
                5 days to go
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom variant="body2">
                Pending Tasks
              </Typography>
              <Typography variant="h4" fontWeight="600">
                2
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Requires attention
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <Typography variant="h5" fontWeight="600" sx={{ mb: 3 }}>
        Quick Actions
      </Typography>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {quickActions.map((action, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <DashboardCard {...action} />
          </Grid>
        ))}
      </Grid>

      {/* Recent Activity & Notifications */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600">
                Recent Activity
              </Typography>
              <Box sx={{ mt: 2 }}>
                {[
                  { text: 'Checked in today at 09:00 AM', time: '2 hours ago' },
                  { text: 'Leave request for March 20-22 is pending approval', time: '1 day ago' },
                  { text: 'Salary for February has been credited', time: '3 days ago' },
                  { text: 'Updated profile information', time: '1 week ago' }
                ].map((activity, idx) => (
                  <Box
                    key={idx}
                    sx={{
                      py: 2,
                      borderBottom: idx < 3 ? '1px solid' : 'none',
                      borderColor: 'divider'
                    }}
                  >
                    <Typography>{activity.text}</Typography>
                    <Typography variant="caption" color="text.secondary">
                      {activity.time}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <NotificationsIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="600">
                  Notifications
                </Typography>
              </Box>
              
              <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: '#fff3e0' }}>
                <Typography variant="body2" fontWeight="500">
                  Leave Request Pending
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Your leave request needs HR approval
                </Typography>
              </Paper>
              
              <Paper variant="outlined" sx={{ p: 2, bgcolor: '#e8f5e9' }}>
                <Typography variant="body2" fontWeight="500">
                  Payroll Processed
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  February salary has been processed
                </Typography>
              </Paper>
              
              <Button 
                component={Link}
                to="leave"
                variant="contained" 
                size="small" 
                fullWidth
                sx={{ mt: 2 }}
              >
                View Details
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default EmployeeDashboard;