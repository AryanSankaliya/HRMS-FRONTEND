import { Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
        textAlign: 'center',
        px: 2
      }}
    >
      <Typography variant="h2" fontWeight="700" gutterBottom>
        Welcome to Dayflow HRMS
      </Typography>
      
      <Typography variant="h5" color="text.secondary" paragraph sx={{ mb: 4 }}>
        Every workday, perfectly aligned
      </Typography>

      <Typography variant="body1" paragraph sx={{ maxWidth: 600, mb: 4 }}>
        Streamline your HR operations with our comprehensive Human Resource Management System.
        Manage attendance, leaves, payroll, and employee data all in one place.
      </Typography>

      {user ? (
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate(`/${user.role}`)}
          sx={{ px: 4, py: 1.5 }}
        >
          Go to {user.role === 'admin' ? 'Admin' : 'Employee'} Dashboard
        </Button>
      ) : (
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            variant="contained"
            size="large"
            onClick={() => navigate('/login')}
            sx={{ px: 4, py: 1.5 }}
          >
            Login
          </Button>
          <Button
            variant="outlined"
            size="large"
            onClick={() => navigate('/signup')}
            sx={{ px: 4, py: 1.5 }}
          >
            Sign Up
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default Dashboard;