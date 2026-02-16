import React, { useState, useEffect } from 'react';
import { plantAPI } from '../services/api';
import Layout from './Layout';
import { Box, Typography, Grid, Card, CardContent, Chip } from '@mui/material';

const UserDashboard = () => {
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await plantAPI.getPlantStats();
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  return (
    <Layout>
      <Box sx={{ p: 3 }}>
        <Typography variant="h4" sx={{ mb: 3, color: '#2e7d32' }}>
          🌱 Plant Owner Dashboard
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Total Plants</Typography>
                <Typography variant="h3" color="primary">{stats.total || 0}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Healthy Plants</Typography>
                <Typography variant="h3" sx={{ color: '#4caf50' }}>{stats.healthy || 0}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Need Attention</Typography>
                <Typography variant="h3" sx={{ color: '#ff9800' }}>{stats.needsAttention || 0}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card>
              <CardContent>
                <Typography variant="h6">Sick Plants</Typography>
                <Typography variant="h3" sx={{ color: '#f44336' }}>{stats.sick || 0}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Layout>
  );
};

export default UserDashboard;