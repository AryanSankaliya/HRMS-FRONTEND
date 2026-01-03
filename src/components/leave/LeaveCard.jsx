import { Card, CardContent, Typography, Box, Chip, Button } from '@mui/material';
import EventIcon from '@mui/icons-material/Event';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import PersonIcon from '@mui/icons-material/Person';

const LeaveCard = ({ leave, onApprove, onReject, isAdmin = false }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'error';
      default: return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return '✓';
      case 'pending': return '⏳';
      case 'rejected': return '✗';
      default: return '';
    }
  };

  return (
    <Card sx={{ mb: 2, '&:hover': { boxShadow: 3 } }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Box>
            {isAdmin && (
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <PersonIcon fontSize="small" sx={{ mr: 1 }} />
                <Typography variant="subtitle2">{leave.employeeName}</Typography>
              </Box>
            )}
            <Typography variant="h6" gutterBottom>
              {leave.type}
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <EventIcon fontSize="small" sx={{ mr: 1 }} />
                <Typography variant="body2">
                  {leave.startDate} - {leave.endDate}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                ({leave.days} day{leave.days > 1 ? 's' : ''})
              </Typography>
            </Box>
          </Box>
          <Chip
            label={`${getStatusIcon(leave.status)} ${leave.status}`}
            color={getStatusColor(leave.status)}
            size="small"
            sx={{ textTransform: 'capitalize' }}
          />
        </Box>

        <Typography variant="body2" paragraph>
          {leave.reason}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Applied on: {leave.appliedDate}
          </Typography>
          
          {isAdmin && leave.status === 'pending' && (
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                size="small"
                variant="contained"
                color="success"
                onClick={() => onApprove(leave.id)}
              >
                Approve
              </Button>
              <Button
                size="small"
                variant="outlined"
                color="error"
                onClick={() => onReject(leave.id)}
              >
                Reject
              </Button>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default LeaveCard;