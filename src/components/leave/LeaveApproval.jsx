import { useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  TextField,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import FilterListIcon from '@mui/icons-material/FilterList';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CommentIcon from '@mui/icons-material/Comment';

const LeaveApproval = () => {
  const [filter, setFilter] = useState('all');
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [approvalDialog, setApprovalDialog] = useState(false);
  const [comment, setComment] = useState('');

  const leaveRequests = [
    { 
      id: 1, 
      employeeId: 'EMP001', 
      name: 'John Doe', 
      department: 'Engineering',
      type: 'Paid Leave', 
      startDate: '2024-03-20', 
      endDate: '2024-03-22', 
      days: 3, 
      status: 'pending', 
      reason: 'Family vacation', 
      appliedDate: '2024-03-15',
      leaveBalance: 12
    },
    { 
      id: 2, 
      employeeId: 'EMP002', 
      name: 'Jane Smith', 
      department: 'Marketing',
      type: 'Sick Leave', 
      startDate: '2024-03-18', 
      endDate: '2024-03-19', 
      days: 2, 
      status: 'pending', 
      reason: 'Medical appointment', 
      appliedDate: '2024-03-14',
      leaveBalance: 10
    },
    { 
      id: 3, 
      employeeId: 'EMP003', 
      name: 'Bob Johnson', 
      department: 'Sales',
      type: 'Unpaid Leave', 
      startDate: '2024-03-25', 
      endDate: '2024-03-26', 
      days: 2, 
      status: 'approved', 
      reason: 'Personal work', 
      appliedDate: '2024-03-10',
      leaveBalance: 8
    },
    { 
      id: 4, 
      employeeId: 'EMP004', 
      name: 'Alice Brown', 
      department: 'HR',
      type: 'Maternity Leave', 
      startDate: '2024-04-01', 
      endDate: '2024-09-27', 
      days: 180, 
      status: 'pending', 
      reason: 'Maternity', 
      appliedDate: '2024-03-05',
      leaveBalance: 180
    },
  ];

  const filteredRequests = filter === 'all' 
    ? leaveRequests 
    : leaveRequests.filter(req => req.status === filter);

  const handleApprove = (id) => {
    setSelectedLeave(leaveRequests.find(req => req.id === id));
    setApprovalDialog(true);
  };

  const handleConfirm = (status) => {
    alert(`Leave ${status === 'approve' ? 'approved' : 'rejected'} successfully!`);
    setApprovalDialog(false);
    setComment('');
  };

  const getStatusChip = (status) => {
    const config = {
      approved: { color: 'success', label: 'Approved' },
      pending: { color: 'warning', label: 'Pending' },
      rejected: { color: 'error', label: 'Rejected' }
    };
    return <Chip label={config[status].label} color={config[status].color} size="small" />;
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight="600" gutterBottom>
            Leave Approval
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Review and approve employee leave requests
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', gap: 2 }}>
          <TextField
            select
            size="small"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            sx={{ minWidth: 150 }}
            InputProps={{
              startAdornment: <FilterListIcon sx={{ mr: 1, color: 'action.active' }} />
            }}
          >
            <MenuItem value="all">All Requests</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
            <MenuItem value="approved">Approved</MenuItem>
            <MenuItem value="rejected">Rejected</MenuItem>
          </TextField>
        </Box>
      </Box>

      {/* Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography color="text.secondary" variant="body2">
                Total Requests
              </Typography>
              <Typography variant="h3">{leaveRequests.length}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography color="text.secondary" variant="body2">
                Pending
              </Typography>
              <Typography variant="h3" color="warning.main">
                {leaveRequests.filter(req => req.status === 'pending').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography color="text.secondary" variant="body2">
                Approved
              </Typography>
              <Typography variant="h3" color="success.main">
                {leaveRequests.filter(req => req.status === 'approved').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent sx={{ textAlign: 'center' }}>
              <Typography color="text.secondary" variant="body2">
                Rejected
              </Typography>
              <Typography variant="h3" color="error.main">
                {leaveRequests.filter(req => req.status === 'rejected').length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Leave Requests Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom fontWeight="600">
            Leave Requests
          </Typography>
          
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Employee</TableCell>
                  <TableCell>Leave Type</TableCell>
                  <TableCell>Dates</TableCell>
                  <TableCell>Duration</TableCell>
                  <TableCell>Reason</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow key={request.id}>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" fontWeight="500">
                          {request.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {request.department} • {request.employeeId}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{request.type}</TableCell>
                    <TableCell>
                      {request.startDate} to {request.endDate}
                    </TableCell>
                    <TableCell>{request.days} days</TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ maxWidth: 200 }}>
                        {request.reason}
                      </Typography>
                    </TableCell>
                    <TableCell>{getStatusChip(request.status)}</TableCell>
                    <TableCell>
                      {request.status === 'pending' ? (
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<CheckCircleIcon />}
                            onClick={() => handleApprove(request.id)}
                          >
                            Approve
                          </Button>
                          <Button
                            variant="outlined"
                            size="small"
                            startIcon={<CancelIcon />}
                            color="error"
                          >
                            Reject
                          </Button>
                        </Box>
                      ) : (
                        <Button size="small" startIcon={<VisibilityIcon />}>
                          View
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Approval Dialog */}
      <Dialog open={approvalDialog} onClose={() => setApprovalDialog(false)}>
        <DialogTitle>Approve Leave Request</DialogTitle>
        <DialogContent>
          {selectedLeave && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Employee: <strong>{selectedLeave.name}</strong>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Leave Type: <strong>{selectedLeave.type}</strong>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Dates: <strong>{selectedLeave.startDate} to {selectedLeave.endDate}</strong>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Duration: <strong>{selectedLeave.days} days</strong>
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Reason: <strong>{selectedLeave.reason}</strong>
              </Typography>
              
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Add Comment (Optional)"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                sx={{ mt: 3 }}
                placeholder="Add any remarks or notes..."
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setApprovalDialog(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            color="error"
            onClick={() => handleConfirm('reject')}
            startIcon={<CancelIcon />}
          >
            Reject
          </Button>
          <Button 
            variant="contained" 
            onClick={() => handleConfirm('approve')}
            startIcon={<CheckCircleIcon />}
          >
            Approve
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default LeaveApproval;