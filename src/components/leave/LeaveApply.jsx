import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Button,
  MenuItem,
  Paper,
  Chip,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress
} from '@mui/material';
import DateRangeIcon from '@mui/icons-material/DateRange';
import AddIcon from '@mui/icons-material/Add';
import PendingIcon from '@mui/icons-material/Pending';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { mockAPI } from '../../utils/mockData';
import { useAuth } from '../../contexts/AuthContext';

const LeaveApply = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [leaveHistory, setLeaveHistory] = useState([]);
  const [leaveTypes, setLeaveTypes] = useState([]);
  
  const [leaveForm, setLeaveForm] = useState({
    type: '',
    startDate: '',
    endDate: '',
    remarks: ''
  });

  // Load leave history and types on component mount
  useEffect(() => {
    fetchLeaveData();
  }, []);

  const fetchLeaveData = async () => {
    try {
      setLoading(true);
      
      // Get leave types from API
      const types = await mockAPI.getLeaveTypes();
      setLeaveTypes(types);
      
      // Get leave history for current user
      if (user?.id) {
        const history = await mockAPI.getLeaveRequests(user.id);
        setLeaveHistory(history);
      }
    } catch (error) {
      console.error('Error fetching leave data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setLeaveForm({
      ...leaveForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!leaveForm.type || !leaveForm.startDate || !leaveForm.endDate) {
      alert('Please fill all required fields');
      return;
    }

    // Validate dates
    const start = new Date(leaveForm.startDate);
    const end = new Date(leaveForm.endDate);
    
    if (end < start) {
      alert('End date must be after start date');
      return;
    }

    setLoading(true);

    try {
      // Calculate days difference
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
      
      // Prepare leave data
      const leaveData = {
        employeeId: user?.id || 'EMP001',
        employeeName: user?.name || 'Employee',
        type: leaveForm.type,
        startDate: leaveForm.startDate,
        endDate: leaveForm.endDate,
        days: days,
        remarks: leaveForm.remarks || 'No remarks provided'
      };

      // Submit leave request
      const result = await mockAPI.applyLeave(leaveData);
      
      if (result.success) {
        alert('Leave application submitted successfully!');
        
        // Reset form
        setLeaveForm({ 
          type: '', 
          startDate: '', 
          endDate: '', 
          remarks: '' 
        });
        
        // Refresh leave history
        await fetchLeaveData();
      } else {
        alert('Failed to submit leave request');
      }
    } catch (error) {
      console.error('Error submitting leave:', error);
      alert('An error occurred while submitting leave request');
    } finally {
      setLoading(false);
    }
  };

  const getStatusChip = (status) => {
    const config = {
      approved: { color: 'success', icon: <CheckCircleIcon /> },
      pending: { color: 'warning', icon: <PendingIcon /> },
      rejected: { color: 'error', icon: <CancelIcon /> }
    };
    
    const chipConfig = config[status] || { color: 'default', icon: null };
    
    return (
      <Chip
        icon={chipConfig.icon}
        label={status}
        color={chipConfig.color}
        size="small"
      />
    );
  };

  // Calculate leave statistics
  const leaveStats = {
    approved: leaveHistory.filter(l => l.status === 'approved').length,
    pending: leaveHistory.filter(l => l.status === 'pending').length,
    rejected: leaveHistory.filter(l => l.status === 'rejected').length
  };

  // Format date for display
  const formatDateRange = (start, end) => {
    const startDate = new Date(start).toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short' 
    });
    const endDate = new Date(end).toLocaleDateString('en-GB', { 
      day: 'numeric', 
      month: 'short',
      year: 'numeric'
    });
    return `${startDate} - ${endDate}`;
  };

  if (loading && leaveHistory.length === 0) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="600" gutterBottom>
          Leave Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Apply for time-off and track your leave requests
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {/* Left Column - Apply Leave Form */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <DateRangeIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" fontWeight="600">
                  Apply for Leave
                </Typography>
              </Box>

              <Alert severity="info" sx={{ mb: 3 }}>
                Leave Balance: {user?.leaveBalance || 12} days remaining
              </Alert>

              <form onSubmit={handleSubmit}>
                <Grid container spacing={2}>
                  <Grid item xs={12}>
                    <TextField
                      select
                      fullWidth
                      label="Leave Type"
                      name="type"
                      value={leaveForm.type}
                      onChange={handleChange}
                      required
                      disabled={loading}
                    >
                      <MenuItem value="">Select Leave Type</MenuItem>
                      {leaveTypes.map((option) => (
                        <MenuItem key={option.id} value={option.name}>
                          {option.name} (Max: {option.maxDays} days)
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Start Date"
                      name="startDate"
                      type="date"
                      value={leaveForm.startDate}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      InputLabelProps={{ shrink: true }}
                      InputProps={{
                        inputProps: { 
                          min: new Date().toISOString().split('T')[0] 
                        }
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="End Date"
                      name="endDate"
                      type="date"
                      value={leaveForm.endDate}
                      onChange={handleChange}
                      required
                      disabled={loading}
                      InputLabelProps={{ shrink: true }}
                      InputProps={{
                        inputProps: { 
                          min: leaveForm.startDate || new Date().toISOString().split('T')[0] 
                        }
                      }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Remarks (Optional)"
                      name="remarks"
                      value={leaveForm.remarks}
                      onChange={handleChange}
                      multiline
                      rows={3}
                      disabled={loading}
                      placeholder="Please provide details about your leave request..."
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={loading ? <CircularProgress size={20} /> : <AddIcon />}
                      fullWidth
                      size="large"
                      disabled={loading}
                    >
                      {loading ? 'Submitting...' : 'Submit Leave Request'}
                    </Button>
                  </Grid>
                </Grid>
              </form>

              <Box sx={{ mt: 4, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                <Typography variant="body2" fontWeight="500" gutterBottom>
                  Leave Policy Highlights:
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  • Paid Leave: 20 days per year<br />
                  • Sick Leave: 15 days per year<br />
                  • Maternity Leave: 180 days<br />
                  • Paternity Leave: 30 days<br />
                  • Advance notice required: 3 days minimum
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Right Column - Leave History */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom fontWeight="600">
                Leave History
              </Typography>
              
              {leaveHistory.length === 0 ? (
                <Alert severity="info" sx={{ mb: 3 }}>
                  No leave requests found
                </Alert>
              ) : (
                <>
                  <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Type</TableCell>
                          <TableCell>Dates</TableCell>
                          <TableCell>Days</TableCell>
                          <TableCell>Status</TableCell>
                          <TableCell>Remarks</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {leaveHistory.map((leave) => (
                          <TableRow key={leave.id}>
                            <TableCell>{leave.type}</TableCell>
                            <TableCell>{formatDateRange(leave.startDate, leave.endDate)}</TableCell>
                            <TableCell>{leave.days}</TableCell>
                            <TableCell>{getStatusChip(leave.status)}</TableCell>
                            <TableCell>
                              <Typography variant="caption" sx={{ maxWidth: 150, display: 'block' }}>
                                {leave.remarks}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>

                  {/* Stats */}
                  <Grid container spacing={2} sx={{ mt: 3 }}>
                    <Grid item xs={4}>
                      <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                          Approved
                        </Typography>
                        <Typography variant="h6" color="success.main">
                          {leaveStats.approved}
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={4}>
                      <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                          Pending
                        </Typography>
                        <Typography variant="h6" color="warning.main">
                          {leaveStats.pending}
                        </Typography>
                      </Paper>
                    </Grid>
                    <Grid item xs={4}>
                      <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                          Rejected
                        </Typography>
                        <Typography variant="h6" color="error.main">
                          {leaveStats.rejected}
                        </Typography>
                      </Paper>
                    </Grid>
                  </Grid>
                </>
              )}

              <Button 
                variant="outlined" 
                fullWidth 
                sx={{ mt: 2 }}
                onClick={fetchLeaveData}
                disabled={loading}
                startIcon={loading ? <CircularProgress size={16} /> : null}
              >
                {loading ? 'Refreshing...' : 'Refresh Leave History'}
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default LeaveApply;