import { Card, CardContent, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

const DashboardCard = ({ title, description, icon, link, color }) => {
  return (
    <Card sx={{ height: '100%', borderLeft: `4px solid ${color}` }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Box sx={{ color: color, mr: 2 }}>
            {icon}
          </Box>
          <Typography variant="h6" fontWeight="500">
            {title}
          </Typography>
        </Box>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {description}
        </Typography>
        
        <Button 
          component={Link} 
          to={link}
          variant="contained" 
          size="small"
          sx={{ 
            backgroundColor: color,
            '&:hover': { backgroundColor: color, opacity: 0.9 }
          }}
        >
          Open
        </Button>
      </CardContent>
    </Card>
  );
};

export default DashboardCard;