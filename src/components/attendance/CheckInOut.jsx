import { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  Alert,
  CircularProgress
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import HistoryIcon from '@mui/icons-material/History';
import TodayIcon from '@mui/icons-material/Today';

const CheckInOut = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [status, setStatus] = useState('not_checked_in');
  const [checkInTime, setCheckInTime] = useState(null);
  const [checkOutTime, setCheckOutTime] = useState(null);
  const [location, setLocation] = useState('Fetching location...');
  const [loading, setLoading] = useState(false);

  // Add this function to use setStatus and remove warning
  const resetAttendance = () => {
    setStatus('not_checked_in');
    setCheckInTime(null);
    setCheckOutTime(null);
    localStorage.removeItem('attendance_status');
    localStorage.removeItem('check_in_time');
    localStorage.removeItem('check_out_time');
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Mock location
    setTimeout(() => {
      setLocation('Office Floor 3, Desk 45');
    }, 2000);

    // Check existing status
    const savedStatus = localStorage.getItem('attendance_status');
    const savedCheckIn = localStorage.getItem('check_in_time');
    
    if (savedStatus === 'checked_in' && savedCheckIn) {
      setStatus('checked_in');
      setCheckInTime(new Date(savedCheckIn));
    }

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    if (!date) return '--:--';
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const handleCheckIn = () => {
    setLoading(true);
    setTimeout(() => {
      const now = new Date();
      setStatus('checked_in');
      setCheckInTime(now);
      localStorage.setItem('attendance_status', 'checked_in');
      localStorage.setItem('check_in_time', now.toISOString());
      setLoading(false);
    }, 1000);
  };

  const handleCheckOut = () => {
    setLoading(true);
    setTimeout(() => {
      const now = new Date();
      setStatus('checked_out');
      setCheckOutTime(now);
      localStorage.setItem('attendance_status', 'checked_out');
      localStorage.setItem('check_out_time', now.toISOString());
      setLoading(false);
    }, 1000);
  };

  const calculateWorkHours = () => {
    if (!checkInTime) return '0:00';
    const endTime = checkOutTime || currentTime;
    const diffMs = endTime - checkInTime;
    const hours = Math.floor(diffMs / (1000 * 60 * 60));
    const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}:${minutes.toString().padStart(2, '0')}`;
  };

  const todaysLog = [
    { time: '09:00 AM', action: 'System Login', type: 'info' },
    { time: '09:05 AM', action: 'Morning Meeting', type: 'meeting' },
    { time: '01:00 PM', action: 'Lunch Break', type: 'break' },
    { time: '05:30 PM', action: 'Team Sync', type: 'meeting' }
  ];

  return (
    <Box className="fade-in">
      <Typography variant="h4" fontWeight="600" gutterBottom>
        Check In / Check Out
      </Typography>
      
      <Grid container spacing={3}>
        {/* Current Status */}
        <Grid item xs={12} md={5}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AccessTimeIcon />
                Current Status
              </Typography>
              
              <Box sx={{ textAlign: 'center', my: 4 }}>
                <Typography variant="h3" color="primary.main" gutterBottom>
                  {formatTime(currentTime)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {currentTime.toLocaleDateString('en-US', { 
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </Typography>
              </Box>

              <Divider sx={{ my: 2 }} />

              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
                <LocationOnIcon color="action" />
                <Typography variant="body2">
                  Location: <strong>{location}</strong>
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                <TodayIcon color="action" />
                <Typography variant="body2">
                  IP Address: <strong>192.168.1.105</strong>
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  fullWidth
                  onClick={handleCheckIn}
                  disabled={status !== 'not_checked_in' || loading}
                  startIcon={<CheckCircleIcon />}
                >
                  {loading ? <CircularProgress size={24} /> : 'Check In'}
                </Button>
                
                <Button
                  variant="contained"
                  color="secondary"
                  size="large"
                  fullWidth
                  onClick={handleCheckOut}
                  disabled={status !== 'checked_in' || loading}
                  startIcon={<HistoryIcon />}
                >
                  {loading ? <CircularProgress size={24} /> : 'Check Out'}
                </Button>
              </Box>

              {/* Add Reset Button to use resetAttendance function */}
              <Button
                variant="outlined"
                size="small"
                fullWidth
                onClick={resetAttendance}
                sx={{ mt: 2 }}
              >
                Reset Attendance
              </Button>

              {status === 'checked_in' && (
                <Alert severity="info" sx={{ mt: 3 }}>
                  You have been checked in since {checkInTime && formatTime(checkInTime)}
                </Alert>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Today's Summary */}
        <Grid item xs={12} md={7}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <HistoryIcon />
                Today's Summary
              </Typography>

              <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={6} md={3}>
                  <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      Check In
                    </Typography>
                    <Typography variant="h6">
                      {checkInTime ? formatTime(checkInTime) : '--:--'}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      Check Out
                    </Typography>
                    <Typography variant="h6">
                      {checkOutTime ? formatTime(checkOutTime) : '--:--'}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      Work Hours
                    </Typography>
                    <Typography variant="h6">
                      {calculateWorkHours()}
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6} md={3}>
                  <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      Status
                    </Typography>
                    <Chip 
                      label={status === 'checked_in' ? 'Active' : status === 'checked_out' ? 'Completed' : 'Not Started'}
                      color={status === 'checked_in' ? 'success' : status === 'checked_out' ? 'info' : 'default'}
                      size="small"
                    />
                  </Paper>
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle2" gutterBottom>
                Today's Activity Log
              </Typography>
              
              <List dense>
                {todaysLog.map((log, index) => (
                  <ListItem key={index}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <AccessTimeIcon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText 
                      primary={log.action}
                      secondary={log.time}
                    />
                    <Chip 
                      label={log.type}
                      size="small"
                      variant="outlined"
                    />
                  </ListItem>
                ))}
              </List>

              <Box sx={{ mt: 3, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary" paragraph>
                  Regular working hours: 9:00 AM - 6:00 PM
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Note: Check-in/out records are automatically saved.
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CheckInOut;