import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import Layout from './Layout';

const AdminDashboardPage = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" sx={{ mb: 3, color: '#2e7d32' }}>
          👨💼 Admin Dashboard
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>User Management</Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  Manage users, roles, and permissions
                </Typography>
                <Button 
                  variant="contained" 
                  onClick={() => navigate('/admin')}
                  sx={{ bgcolor: '#2e7d32' }}
                >
                  Manage Users
                </Button>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ mb: 2 }}>System Analytics</Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  View platform usage and statistics
                </Typography>
                <Button variant="outlined" sx={{ borderColor: '#2e7d32', color: '#2e7d32' }}>
                  View Analytics
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Layout>
  );
};

export default AdminDashboardPage;