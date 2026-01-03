import React from 'react';
import { Box, Typography, Button, Grid, Card, CardContent, Container, IconButton, TextField, List, ListItem, ListItemButton, ListItemText, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import PeopleIcon from '@mui/icons-material/People';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import WorkIcon from '@mui/icons-material/Work';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <PeopleIcon />,
      title: 'Employee Management',
      description: 'Centralized employee database with detailed profiles, documents, and tracking.'
    },
    {
      icon: <CalendarTodayIcon />,
      title: 'Attendance Tracking',
      description: 'Real-time attendance monitoring with GPS location and facial recognition.'
    },
    {
      icon: <AttachMoneyIcon />,
      title: 'Payroll Processing',
      description: 'Automated salary calculations, tax deductions, and instant payslip generation.'
    },
    {
      icon: <DashboardIcon />,
      title: 'Analytics Dashboard',
      description: 'AI-powered insights and comprehensive reports for data-driven decisions.'
    }
  ];

  const benefits = [
    'Reduce HR paperwork by 80%',
    'Improve employee productivity',
    'Ensure compliance with labor laws',
    'Real-time attendance tracking',
    'Automated payroll processing',
    '24/7 cloud-based access'
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1976d2 0%, #21CBF3 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Background Pattern */}
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          opacity: 0.3
        }} />
        
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Typography 
            variant="h1" 
            fontWeight="800" 
            gutterBottom
            sx={{ 
              fontSize: { xs: '2.5rem', md: '3.5rem', lg: '4rem' },
              mb: 2
            }}
          >
            DAYFLOW HRMS
          </Typography>
          <Typography 
            variant="h4" 
            gutterBottom 
            sx={{ 
              mb: 4, 
              opacity: 0.9,
              fontSize: { xs: '1.5rem', md: '2rem' }
            }}
          >
            Modern HR Management Made Simple
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              maxWidth: 800, 
              mx: 'auto', 
              mb: 6, 
              opacity: 0.8,
              fontSize: { xs: '1rem', md: '1.25rem' }
            }}
          >
            Streamline your HR operations with our all-in-one platform for employee management, 
            attendance tracking, payroll processing, and powerful analytics.
          </Typography>
          <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/signup')}
              sx={{ 
                bgcolor: 'white', 
                color: 'primary.main',
                px: 5,
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: '600',
                borderRadius: 3,
                '&:hover': { 
                  bgcolor: 'grey.100',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                },
                transition: 'all 0.3s ease'
              }}
              endIcon={<ArrowForwardIcon />}
            >
              Start Free Trial
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate('/login')}
              sx={{ 
                color: 'white',
                borderColor: 'white',
                px: 5,
                py: 1.5,
                fontSize: '1.1rem',
                fontWeight: '600',
                borderRadius: 3,
                '&:hover': { 
                  bgcolor: 'rgba(255,255,255,0.1)',
                  borderColor: 'white',
                  transform: 'translateY(-2px)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              Schedule Demo
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Stats Bar */}
      <Box sx={{ 
        bgcolor: 'background.paper', 
        py: 4,
        borderBottom: '1px solid',
        borderColor: 'divider'
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={3} justifyContent="center" textAlign="center">
            <Grid item xs={6} sm={3}>
              <Typography variant="h3" fontWeight="700" color="primary.main">
                500+
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Companies
              </Typography>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Typography variant="h3" fontWeight="700" color="primary.main">
                50K+
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Employees
              </Typography>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Typography variant="h3" fontWeight="700" color="primary.main">
                99.9%
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Uptime
              </Typography>
            </Grid>
            <Grid item xs={6} sm={3}>
              <Typography variant="h3" fontWeight="700" color="primary.main">
                24/7
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Support
              </Typography>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography 
            variant="h2" 
            fontWeight="800" 
            gutterBottom
            sx={{ 
              background: 'linear-gradient(45deg, #1976d2 30%, #21CBF3 90%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              mb: 2
            }}
          >
            Powerful Features
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
            Everything you need to manage your human resources efficiently
          </Typography>
        </Box>
        
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card 
                sx={{ 
                  height: '100%',
                  borderRadius: 4,
                  boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                  border: '1px solid',
                  borderColor: 'divider',
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    transform: 'translateY(-12px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
                    borderColor: 'primary.main'
                  }
                }}
              >
                <CardContent sx={{ p: 4, textAlign: 'center', height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Box 
                    sx={{ 
                      color: 'white',
                      mb: 3,
                      width: 70,
                      height: 70,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto',
                      background: 'linear-gradient(135deg, #1976d2 0%, #21CBF3 100%)',
                      boxShadow: '0 8px 16px rgba(25, 118, 210, 0.2)'
                    }}
                  >
                    {React.cloneElement(feature.icon, { sx: { fontSize: 32 } })}
                  </Box>
                  <Typography variant="h5" fontWeight="600" gutterBottom sx={{ mb: 2 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1 }}>
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Benefits Section */}
        <Box sx={{ mt: 12, textAlign: 'center' }}>
          <Typography variant="h3" fontWeight="700" gutterBottom>
            Why Choose Dayflow HRMS?
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ mb: 6, maxWidth: 600, mx: 'auto' }}>
            Transform your HR operations with our comprehensive solution
          </Typography>
          
          <Grid container spacing={3} justifyContent="center">
            {benefits.map((benefit, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  bgcolor: 'background.paper',
                  p: 3,
                  borderRadius: 2,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.1)'
                  }
                }}>
                  <CheckCircleIcon color="primary" sx={{ mr: 2 }} />
                  <Typography variant="body1" fontWeight="500">
                    {benefit}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      {/* CTA Section */}
      <Box sx={{ 
        bgcolor: 'primary.main', 
        color: 'white',
        py: 10,
        mt: 10,
        position: 'relative',
        overflow: 'hidden'
      }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <Typography variant="h3" fontWeight="700" gutterBottom>
              Ready to Transform Your HR Operations?
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9, mb: 4, maxWidth: 700, mx: 'auto' }}>
              Start your free trial today and experience the future of human resource management
            </Typography>
            <Box sx={{ display: 'flex', gap: 3, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                onClick={() => navigate('/signup')}
                sx={{ 
                  bgcolor: 'white', 
                  color: 'primary.main',
                  px: 5,
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  borderRadius: 3,
                  '&:hover': { 
                    bgcolor: 'grey.100',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
                  }
                }}
              >
                Start Free Trial
              </Button>
              <Button
                variant="outlined"
                size="large"
                onClick={() => navigate('/login')}
                sx={{ 
                  color: 'white',
                  borderColor: 'white',
                  px: 5,
                  py: 1.5,
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  borderRadius: 3,
                  '&:hover': { 
                    bgcolor: 'rgba(255,255,255,0.1)',
                    borderColor: 'white',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Schedule Demo
              </Button>
            </Box>
          </Box>
        </Container>
        
        {/* Background Pattern */}
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          opacity: 0.3
        }} />
      </Box>

      {/* Footer */}
      <Box sx={{ 
        bgcolor: 'background.paper', 
        py: 6,
        borderTop: '1px solid',
        borderColor: 'divider'
      }}>
        <Container maxWidth="lg">
          <Grid container spacing={4}>
            <Grid item xs={12} md={4}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <WorkIcon sx={{ fontSize: 32, color: 'primary.main', mr: 1 }} />
                <Typography variant="h5" fontWeight="700">
                  Dayflow HRMS
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Streamline your HR operations with our comprehensive Human Resource Management System.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2 }}>
                <IconButton color="primary">
                  <FacebookIcon />
                </IconButton>
                <IconButton color="primary">
                  <TwitterIcon />
                </IconButton>
                <IconButton color="primary">
                  <LinkedInIcon />
                </IconButton>
                <IconButton color="primary">
                  <InstagramIcon />
                </IconButton>
              </Box>
            </Grid>
            
            <Grid item xs={6} md={2}>
              <Typography variant="h6" fontWeight="600" gutterBottom>
                Product
              </Typography>
              <List dense>
                {['Features', 'Pricing', 'API', 'Documentation'].map((item) => (
                  <ListItem key={item} disablePadding sx={{ mb: 1 }}>
                    <ListItemButton component="a" href="#" sx={{ p: 0 }}>
                      <ListItemText primary={item} />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Grid>
            
            <Grid item xs={6} md={2}>
              <Typography variant="h6" fontWeight="600" gutterBottom>
                Company
              </Typography>
              <List dense>
                {['About', 'Blog', 'Careers', 'Contact'].map((item) => (
                  <ListItem key={item} disablePadding sx={{ mb: 1 }}>
                    <ListItemButton component="a" href="#" sx={{ p: 0 }}>
                      <ListItemText primary={item} />
                    </ListItemButton>
                  </ListItem>
                ))}
              </List>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Typography variant="h6" fontWeight="600" gutterBottom>
                Subscribe to Newsletter
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Get the latest updates and news
              </Typography>
              <Box component="form" sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  size="small"
                  placeholder="Your email"
                  fullWidth
                  sx={{ bgcolor: 'background.default' }}
                />
                <Button variant="contained" type="submit">
                  Subscribe
                </Button>
              </Box>
            </Grid>
          </Grid>
          
          <Divider sx={{ my: 4 }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
            <Typography variant="body2" color="text.secondary">
              © {new Date().getFullYear()} Dayflow HRMS. All rights reserved.
            </Typography>
            <Box sx={{ display: 'flex', gap: 3, mt: { xs: 2, md: 0 } }}>
              <Typography variant="body2" color="text.secondary" component="a" href="#" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                Privacy Policy
              </Typography>
              <Typography variant="body2" color="text.secondary" component="a" href="#" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                Terms of Service
              </Typography>
              <Typography variant="body2" color="text.secondary" component="a" href="#" sx={{ textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                Cookie Policy
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;