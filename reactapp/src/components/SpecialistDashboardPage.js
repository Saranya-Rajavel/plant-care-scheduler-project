import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout';

const SpecialistDashboardPage = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" sx={{ mb: 3, color: '#2e7d32' }}>
          👨🌾 Specialist Dashboard
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>Consultations</Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Manage client consultations and appointments
                </Typography>
                <Button 
                  variant="contained" 
                  onClick={() => navigate('/consultations')}
                  sx={{ bgcolor: '#2e7d32' }}
                >
                  View Consultations
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>Specialist Tools</Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Access specialist tools and resources
                </Typography>
                <Button 
                  variant="outlined" 
                  onClick={() => navigate('/specialist')}
                  sx={{ borderColor: '#2e7d32', color: '#2e7d32' }}
                >
                  Specialist Panel
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Layout>
  );
};

export default SpecialistDashboardPage;