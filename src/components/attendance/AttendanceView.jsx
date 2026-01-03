import { useState } from 'react';
import {
  Grid,
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  TextField,
  MenuItem
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { DataGrid } from '@mui/x-data-grid';

const AttendanceView = () => {
  const [viewType, setViewType] = useState('daily');
  const [selectedMonth, setSelectedMonth] = useState('2024-03');

  const attendanceData = [
    { id: 1, date: '2024-03-01', day: 'Friday', status: 'present', checkIn: '09:00', checkOut: '18:00', hours: '9.0' },
    { id: 2, date: '2024-03-02', day: 'Saturday', status: 'weekend', checkIn: '-', checkOut: '-', hours: '-' },
    { id: 3, date: '2024-03-03', day: 'Sunday', status: 'weekend', checkIn: '-', checkOut: '-', hours: '-' },
    { id: 4, date: '2024-03-04', day: 'Monday', status: 'present', checkIn: '09:15', checkOut: '17:45', hours: '8.5' },
    { id: 5, date: '2024-03-05', day: 'Tuesday', status: 'half-day', checkIn: '09:00', checkOut: '13:00', hours: '4.0' },
    { id: 6, date: '2024-03-06', day: 'Wednesday', status: 'absent', checkIn: '-', checkOut: '-', hours: '0.0' },
    { id: 7, date: '2024-03-07', day: 'Thursday', status: 'present', checkIn: '08:45', checkOut: '17:30', hours: '8.75' },
  ];

  const columns = [
    { field: 'date', headerName: 'Date', width: 120 },
    { field: 'day', headerName: 'Day', width: 100 },
    { 
      field: 'status', 
      headerName: 'Status', 
      width: 120,
      renderCell: (params) => {
        const statusConfig = {
          present: { label: 'Present', color: 'success', icon: <CheckCircleIcon /> },
          absent: { label: 'Absent', color: 'error', icon: <CancelIcon /> },
          'half-day': { label: 'Half Day', color: 'warning', icon: <AccessTimeIcon /> },
          weekend: { label: 'Weekend', color: 'info', icon: <CalendarMonthIcon /> },
        };
        
        const config = statusConfig[params.value] || { label: params.value, color: 'default' };
        
        return (
          <Chip
            icon={config.icon}
            label={config.label}
            color={config.color}
            variant="outlined"
            size="small"
          />
        );
      }
    },
    { field: 'checkIn', headerName: 'Check In', width: 100 },
    { field: 'checkOut', headerName: 'Check Out', width: 100 },
    { field: 'hours', headerName: 'Total Hours', width: 100 },
  ];

  const getStatusCounts = () => {
    const counts = { present: 0, absent: 0, 'half-day': 0 };
    attendanceData.forEach(item => {
      if (counts[item.status] !== undefined) {
        counts[item.status]++;
      }
    });
    return counts;
  };

  const statusCounts = getStatusCounts();

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" fontWeight="600">
          Attendance Management
        </Typography>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            select
            size="small"
            value={viewType}
            onChange={(e) => setViewType(e.target.value)}
            sx={{ minWidth: 120 }}
          >
            <MenuItem value="daily">Daily View</MenuItem>
            <MenuItem value="weekly">Weekly View</MenuItem>
            <MenuItem value="monthly">Monthly View</MenuItem>
          </TextField>
          <TextField
            type="month"
            size="small"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            sx={{ minWidth: 150 }}
          />
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography color="text.secondary" gutterBottom>
                Present Days
              </Typography>
              <Typography variant="h3" fontWeight="600" color="success.main">
                {statusCounts.present}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                This month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography color="text.secondary" gutterBottom>
                Absent Days
              </Typography>
              <Typography variant="h3" fontWeight="600" color="error.main">
                {statusCounts.absent}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                This month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography color="text.secondary" gutterBottom>
                Half Days
              </Typography>
              <Typography variant="h3" fontWeight="600" color="warning.main">
                {statusCounts['half-day']}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                This month
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography color="text.secondary" gutterBottom>
                Attendance Rate
              </Typography>
              <Typography variant="h3" fontWeight="600" color="primary.main">
                85%
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Overall
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Check In/Out Section */}
      <Card sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="600">
            Today's Attendance
          </Typography>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Current Status
                </Typography>
                <Chip 
                  label="Not Checked In" 
                  color="warning" 
                  size="large" 
                  sx={{ mb: 2 }}
                />
                <Typography variant="caption" color="text.secondary">
                  Last check-in: Yesterday, 09:15 AM
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
                <Button 
                  variant="contained" 
                  size="large"
                  sx={{ px: 4, py: 1.5 }}
                >
                  Check In
                </Button>
                <Button 
                  variant="outlined" 
                  size="large"
                  sx={{ px: 4, py: 1.5 }}
                  disabled
                >
                  Check Out
                </Button>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: 'block', textAlign: 'center' }}>
                Working hours: 9:00 AM - 6:00 PM
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Attendance Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="600">
            Attendance Record - March 2024
          </Typography>
          
          <Box sx={{ height: 400, width: '100%' }}>
            <DataGrid
              rows={attendanceData}
              columns={columns}
              pageSize={5}
              rowsPerPageOptions={[5, 10, 20]}
              disableSelectionOnClick
            />
          </Box>
          
          <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              Total Working Days: 22 | Present: 18 | Absent: 1 | Half Days: 1
            </Typography>
            <Button variant="outlined" size="small">
              Export to PDF
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AttendanceView;