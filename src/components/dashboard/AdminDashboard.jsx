import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Avatar,
  TextField,
  InputAdornment,
  IconButton
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import PeopleIcon from '@mui/icons-material/People';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import DateRangeIcon from '@mui/icons-material/DateRange';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import PendingActionsIcon from '@mui/icons-material/PendingActions';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const AdminDashboard = () => {
  const [employees] = useState([
    { id: 'EMP001', name: 'John Doe', department: 'Engineering', position: 'Developer', status: 'active', attendance: '95%' },
    { id: 'EMP002', name: 'Jane Smith', department: 'Marketing', position: 'Manager', status: 'active', attendance: '98%' },
    { id: 'EMP003', name: 'Bob Johnson', department: 'Sales', position: 'Executive', status: 'inactive', attendance: '85%' },
    { id: 'EMP004', name: 'Alice Brown', department: 'HR', position: 'Specialist', status: 'active', attendance: '92%' },
    { id: 'EMP005', name: 'Charlie Wilson', department: 'Engineering', position: 'Lead', status: 'active', attendance: '96%' },
  ]);

  const pendingLeaves = [
    { id: 1, name: 'John Doe', type: 'Paid Leave', dates: 'Mar 20-22', days: 3, reason: 'Family vacation' },
    { id: 2, name: 'Bob Johnson', type: 'Sick Leave', dates: 'Mar 18-19', days: 2, reason: 'Medical appointment' },
    { id: 3, name: 'Alice Brown', type: 'Unpaid Leave', dates: 'Mar 25-26', days: 2, reason: 'Personal work' },
  ];

  const stats = [
    { title: 'Total Employees', value: '48', icon: <PeopleIcon />, color: '#1976d2' },
    { title: 'Present Today', value: '42', icon: <CalendarTodayIcon />, color: '#2e7d32' },
    { title: 'Pending Leaves', value: '5', icon: <PendingActionsIcon />, color: '#ed6c02' },
    { title: 'Monthly Payroll', value: '₹4.2L', icon: <AttachMoneyIcon />, color: '#9c27b0' },
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="600" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage employees, attendance, leaves, and payroll
        </Typography>
      </Box>

      {/* Search Bar */}
      <Box sx={{ display: 'flex', gap:2, mb: 4 }}>
        <TextField
          fullWidth
          placeholder="Search employees..."
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
        <Button variant="outlined" startIcon={<FilterListIcon />}>
          Filters
        </Button>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography color="text.secondary" variant="body2">
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" fontWeight="600">
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{ color: stat.color }}>
                    {stat.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        {/* Left Column - Employee List */}
        <Grid item xs={12} md={7}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="600">
                  Employee List
                </Typography>
                <Button variant="contained" size="small">
                  Add Employee
                </Button>
              </Box>

              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell>Department</TableCell>
                      <TableCell>Position</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Attendance</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {employees.map((employee) => (
                      <TableRow key={employee.id}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar sx={{ width: 32, height: 32, mr: 1 }}>
                              {employee.name.charAt(0)}
                            </Avatar>
                            <Box>
                              <Typography variant="body2" fontWeight="500">
                                {employee.name}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {employee.id}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>{employee.department}</TableCell>
                        <TableCell>{employee.position}</TableCell>
                        <TableCell>
                          <Chip 
                            label={employee.status} 
                            color={employee.status === 'active' ? 'success' : 'default'} 
                            size="small" 
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color={employee.attendance > '90%' ? 'success.main' : 'warning.main'}>
                            {employee.attendance}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <IconButton size="small">
                            <MoreVertIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column - Pending Approvals */}
        <Grid item xs={12} md={5}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <DateRangeIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="600">
                  Pending Leave Approvals
                </Typography>
              </Box>

              {pendingLeaves.map((leave) => (
                <Paper key={leave.id} variant="outlined" sx={{ p: 2, mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                    <Box>
                      <Typography variant="subtitle2" fontWeight="500">
                        {leave.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {leave.type} • {leave.dates} ({leave.days} days)
                      </Typography>
                    </Box>
                    <Chip label="Pending" color="warning" size="small" />
                  </Box>
                  
                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {leave.reason}
                  </Typography>
                  
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button 
                      variant="contained" 
                      size="small" 
                      startIcon={<CheckCircleIcon />}
                      sx={{ flex: 1 }}
                    >
                      Approve
                    </Button>
                    <Button 
                      variant="outlined" 
                      size="small" 
                      startIcon={<CancelIcon />}
                      sx={{ flex: 1 }}
                    >
                      Reject
                    </Button>
                  </Box>
                </Paper>
              ))}

              <Button variant="outlined" fullWidth sx={{ mt: 1 }}>
                View All Pending Requests
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <Card sx={{ mt: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600">
                This Month Overview
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      Avg. Attendance
                    </Typography>
                    <Typography variant="h6" color="success.main">
                      94.2%
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      Leave Rate
                    </Typography>
                    <Typography variant="h6" color="warning.main">
                      3.8%
                    </Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      New Hires
                    </Typography>
                    <Typography variant="h6">2</Typography>
                  </Paper>
                </Grid>
                <Grid item xs={6}>
                  <Paper variant="outlined" sx={{ p: 2 }}>
                    <Typography variant="caption" color="text.secondary">
                      Payroll Processed
                    </Typography>
                    <Typography variant="h6" color="success.main">
                      ₹4.2L
                    </Typography>
                  </Paper>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;