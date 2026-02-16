import React, { useState, useEffect } from 'react';
import { plantAPI, speciesAPI } from '../services/api';
import Layout from './Layout';
import '../styles/global.css';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Pagination,
  CircularProgress,
  Alert,
  IconButton,
  Fab
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  PhotoCamera as PhotoCameraIcon,
  Search as SearchIcon,
  FilterList as FilterListIcon
} from '@mui/icons-material';

const Plants = () => {
  const [plants, setPlants] = useState([]);
  const [species, setSpecies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPlant, setEditingPlant] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [pageSize, setPageSize] = useState(6);
  const [filters, setFilters] = useState({
    name: '',
    healthStatus: '',
    location: '',
    species: '',
    sortBy: 'name',
    sortDir: 'asc'
  });
  const [formData, setFormData] = useState({
    name: '',
    speciesId: '',
    healthStatus: 'HEALTHY',
    location: '',
    notes: '',
    imageUrl: ''
  });
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchPlants();
    fetchSpecies();
  }, [currentPage, filters, pageSize]);

  const fetchPlants = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        size: pageSize
      };
      
      if (filters.name && filters.name.trim()) params.name = filters.name;
      if (filters.healthStatus) params.healthStatus = filters.healthStatus;
      if (filters.location && filters.location.trim()) params.location = filters.location;
      if (filters.species) params.speciesId = filters.species;
      
      const response = await plantAPI.getPlants(params);
      console.log('Plants API response:', response.data);
      console.log('Plants content:', response.data?.content);
      console.log('Total elements:', response.data?.totalElements);
      
      const plants = response.data?.content || [];
      setPlants(plants);
      setTotalPages(response.data?.totalPages || 0);
      setTotalElements(response.data?.totalElements || 0);
      console.log('Set plants:', plants.length, 'plants, total:', response.data?.totalElements);
    } catch (error) {
      console.error('Error fetching plants:', error);
      console.error('Error details:', error.response?.data);
      setPlants([]);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  };

  const fetchSpecies = async () => {
    try {
      const response = await speciesAPI.getAllSpecies();
      setSpecies(response.data || []);
    } catch (error) {
      console.error('Error fetching species:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.name.trim()) {
      setError('Plant name is required');
      return;
    }
    
    if (!formData.speciesId) {
      setError('Please select a species');
      return;
    }
    
    try {
      const submitData = {
        name: formData.name.trim(),
        speciesId: parseInt(formData.speciesId),
        healthStatus: formData.healthStatus || 'HEALTHY',
        location: formData.location?.trim() || '',
        notes: formData.notes?.trim() || '',
        imageUrl: formData.imageUrl?.trim() || ''
      };
      
      if (editingPlant) {
        await plantAPI.updatePlant(editingPlant.id, submitData);
        setSuccess('Plant updated successfully!');
      } else {
        await plantAPI.addPlant(submitData);
        setSuccess('Plant added successfully!');
      }
      
      setShowModal(false);
      setEditingPlant(null);
      resetForm();
      await fetchPlants();
    } catch (error) {
      console.error('Error saving plant:', error);
      setError('Error saving plant: ' + (error.response?.data?.message || error.message));
    }
  };

  const handleEdit = (plant) => {
    setEditingPlant(plant);
    setFormData({
      name: plant.name,
      speciesId: plant.species?.id || '',
      healthStatus: plant.healthStatus,
      location: plant.location || '',
      notes: plant.notes || '',
      imageUrl: plant.imageUrl || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this plant?')) {
      try {
        await plantAPI.deletePlant(id);
        fetchPlants();
      } catch (error) {
        console.error('Error deleting plant:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      speciesId: '',
      healthStatus: 'HEALTHY',
      location: '',
      notes: '',
      imageUrl: ''
    });
    setError('');
    setSuccess('');
  };

  /*const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setError('Please select a valid image file (JPEG, PNG, GIF, WebP)');
      return;
    }

    setUploading(true);
    setError('');
    
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api/upload/image', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: formData
      });
      
      if (response.ok) {
        const data = await response.json();
        setFormData(prev => ({ ...prev, imageUrl: `https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io${data.imageUrl}` }));
        setSuccess('Image uploaded successfully!');
      } else {
        setError('Failed to upload image');
      }
    } catch (error) {
      setError('Error uploading image: ' + error.message);
    } finally {
      setUploading(false);
    }
  };*/

  const handleImageUpload = async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  if (file.size > 10 * 1024 * 1024) {
    setError('File size must be less than 10MB');
    return;
  }

  const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (!allowedTypes.includes(file.type)) {
    setError('Please select a valid image file (JPEG, PNG, GIF, WebP)');
    return;
  }

  setUploading(true);
  setError('');

  try {
    const formDataData = new FormData();
    formDataData.append('file', file);

    // 🚀 Upload using API base URL http://localhost:8080/api
    const response = await plantAPI.uploadImage(formDataData);
    const data = response.data;

    // Save full image URL so frontend can preview it
    setFormData((prev) => ({
      ...prev,
      imageUrl: `http://localhost:8080${data.imageUrl}`,
    }));

    setSuccess('Image uploaded successfully!');
  } catch (error) {
    console.error('Error uploading image:', error);
    setError(
      'Error uploading image: ' + (error.response?.data?.error || error.message)
    );
  } finally {
    setUploading(false);
  }
};


  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
    setCurrentPage(0);
  };
  
  const handlePageSizeChange = (e) => {
    setPageSize(parseInt(e.target.value));
    setCurrentPage(0);
  };

  const getPlantEmoji = (speciesName) => {
    const emojiMap = {
      'monstera': '🌿',
      'snake': '🐍',
      'pothos': '🌱',
      'fiddle': '🎻',
      'peace': '☮️'
    };
    const key = Object.keys(emojiMap).find(k => speciesName?.toLowerCase().includes(k));
    return emojiMap[key] || '🌱';
  };

  return (
    <Layout>
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Box>
            <Typography variant="h3" component="h1" sx={{ color: '#2e7d32', mb: 1, fontWeight: 'bold' }}>
              🌿 My Plants
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Manage your plant collection and track their health
            </Typography>
          </Box>
          <Fab 
            color="primary"
            variant="extended"
            onClick={() => setShowModal(true)}
            sx={{ bgcolor: '#2e7d32', '&:hover': { bgcolor: '#1b5e20' } }}
          >
            <AddIcon sx={{ mr: 1 }} />
            Add Plant
          </Fab>
        </Box>

        {/* Search and Filters */}
        <Card sx={{ mb: 3, p: 2 }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Search Plants"
                name="name"
                value={filters.name}
                onChange={handleFilterChange}
                placeholder="Search by plant name..."
                InputProps={{
                  startAdornment: <SearchIcon sx={{ color: 'action.active', mr: 1 }} />
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Health Status</InputLabel>
                <Select
                  name="healthStatus"
                  value={filters.healthStatus}
                  onChange={handleFilterChange}
                  label="Health Status"
                >
                  <MenuItem value="">All Status</MenuItem>
                  <MenuItem value="HEALTHY">Healthy</MenuItem>
                  <MenuItem value="NEEDS_ATTENTION">Needs Attention</MenuItem>
                  <MenuItem value="SICK">Sick</MenuItem>
                  <MenuItem value="RECOVERING">Recovering</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <TextField
                fullWidth
                label="Location"
                name="location"
                value={filters.location}
                onChange={handleFilterChange}
                placeholder="Filter by location..."
              />
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Species</InputLabel>
                <Select
                  name="species"
                  value={filters.species}
                  onChange={handleFilterChange}
                  label="Species"
                >
                  <MenuItem value="">All Species</MenuItem>
                  {species.map(s => (
                    <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={2}>
              <FormControl fullWidth>
                <InputLabel>Sort By</InputLabel>
                <Select
                  name="sortBy"
                  value={filters.sortBy}
                  onChange={handleFilterChange}
                  label="Sort By"
                >
                  <MenuItem value="name">Name</MenuItem>
                  <MenuItem value="createdDate">Date Added</MenuItem>
                  <MenuItem value="healthStatus">Health Status</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={1}>
              <Button
                variant="outlined"
                onClick={() => {
                  setFilters({
                    name: '',
                    healthStatus: '',
                    location: '',
                    species: '',
                    sortBy: 'name',
                    sortDir: 'asc'
                  });
                  setCurrentPage(0);
                }}
                sx={{ height: '56px', minWidth: '100px', borderColor: '#2e7d32', color: '#2e7d32' }}
              >
                Clear
              </Button>
            </Grid>
            <Grid item xs={12} sm={6} md={1}>
              <FormControl fullWidth>
                <InputLabel>Per Page</InputLabel>
                <Select
                  value={pageSize}
                  onChange={handlePageSizeChange}
                  label="Per Page"
                >
                  <MenuItem value={3}>3</MenuItem>
                  <MenuItem value={6}>6</MenuItem>
                  <MenuItem value={9}>9</MenuItem>
                  <MenuItem value={12}>12</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Card>

        {/* Plants Grid */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <CircularProgress size={60} sx={{ color: '#2e7d32' }} />
          </Box>
        ) : (
          <>
            <Grid container spacing={3}>
              {plants.map(plant => (
                <Grid item xs={12} sm={6} md={4} key={plant.id}>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform 0.2s', '&:hover': { transform: 'translateY(-4px)' } }}>
                    <CardMedia
                      sx={{ height: 200, position: 'relative', bgcolor: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      {plant.imageUrl ? (
                        <img 
                          src={plant.imageUrl} 
                          alt={plant.name} 
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : (
                        <Typography variant="h1" sx={{ fontSize: '4rem' }}>
                          {getPlantEmoji(plant.species?.name)}
                        </Typography>
                      )}
                      <Chip
                        label={plant.healthStatus?.replace('_', ' ')}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          bgcolor: plant.healthStatus === 'HEALTHY' ? '#4caf50' : 
                                  plant.healthStatus === 'NEEDS_ATTENTION' ? '#ff9800' : 
                                  plant.healthStatus === 'SICK' ? '#f44336' : '#2196f3',
                          color: 'white',
                          fontWeight: 'bold'
                        }}
                      />
                    </CardMedia>
                    <CardContent sx={{ flexGrow: 1, p: 2 }}>
                      <Typography variant="h6" component="h3" sx={{ mb: 1, fontWeight: 'bold' }}>
                        {plant.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        <strong>Species:</strong> {plant.species?.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        <strong>Location:</strong> {plant.location || 'Not specified'}
                      </Typography>
                      {plant.notes && (
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, fontSize: '0.875rem' }}>
                          {plant.notes.length > 80 ? `${plant.notes.substring(0, 80)}...` : plant.notes}
                        </Typography>
                      )}
                      <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                        <Button 
                          variant="outlined"
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => handleEdit(plant)}
                          sx={{ flex: 1, borderColor: '#2e7d32', color: '#2e7d32', '&:hover': { borderColor: '#1b5e20', bgcolor: '#e8f5e8' } }}
                        >
                          Edit
                        </Button>
                        <Button 
                          variant="outlined"
                          size="small"
                          startIcon={<DeleteIcon />}
                          onClick={() => handleDelete(plant.id)}
                          sx={{ flex: 1, borderColor: '#d32f2f', color: '#d32f2f', '&:hover': { borderColor: '#b71c1c', bgcolor: '#ffebee' } }}
                        >
                          Delete
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {plants.length === 0 && (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h1" sx={{ fontSize: '4rem', mb: 2 }}>🌱</Typography>
                <Typography variant="h5" sx={{ mb: 1, color: 'text.secondary' }}>No plants found</Typography>
                <Typography variant="body1" color="text.secondary">
                  Start building your plant collection by adding your first plant!
                </Typography>
              </Box>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 4, gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <Typography variant="body2" color="text.secondary">
                    Showing {(currentPage * pageSize) + 1}-{Math.min((currentPage + 1) * pageSize, totalElements)} of {totalElements} plants
                  </Typography>
                  <Chip 
                    label={`Page ${currentPage + 1} of ${totalPages}`} 
                    size="small" 
                    sx={{ bgcolor: '#e8f5e8', color: '#2e7d32' }}
                  />
                </Box>
                <Pagination 
                  count={totalPages}
                  page={currentPage + 1}
                  onChange={(event, value) => setCurrentPage(value - 1)}
                  color="primary"
                  size="large"
                  showFirstButton
                  showLastButton
                  sx={{ 
                    '& .MuiPaginationItem-root': { 
                      color: '#2e7d32',
                      '&:hover': { bgcolor: '#e8f5e8' }
                    }, 
                    '& .Mui-selected': { 
                      bgcolor: '#2e7d32 !important',
                      color: 'white !important'
                    }
                  }}
                />
              </Box>
            )}
            
            {/* Always show pagination info even with single page */}
            {plants.length > 0 && totalPages <= 1 && (
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Typography variant="body2" color="text.secondary">
                  Showing all {totalElements} plants
                </Typography>
              </Box>
            )}
          </>
        )}

        {/* Add/Edit Plant Modal */}
        <Dialog 
          open={showModal} 
          onClose={() => {
            setShowModal(false);
            setEditingPlant(null);
            resetForm();
          }}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle sx={{ bgcolor: '#2e7d32', color: 'white', fontWeight: 'bold' }}>
            {editingPlant ? 'Edit Plant' : 'Add New Plant'}
          </DialogTitle>
          <form onSubmit={handleSubmit}>
            <DialogContent sx={{ pt: 3 }}>
              {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
              {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
              
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Plant Name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                    placeholder="Enter plant name"
                  />
                </Grid>
                
                <Grid item xs={12}>
                  <FormControl fullWidth required>
                    <InputLabel>Species</InputLabel>
                    <Select
                      value={formData.speciesId}
                      onChange={(e) => setFormData({...formData, speciesId: e.target.value})}
                      label="Species"
                    >
                      {species.map(s => (
                        <MenuItem key={s.id} value={s.id}>{s.name}</MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Health Status</InputLabel>
                    <Select
                      value={formData.healthStatus}
                      onChange={(e) => setFormData({...formData, healthStatus: e.target.value})}
                      label="Health Status"
                    >
                      <MenuItem value="HEALTHY">Healthy</MenuItem>
                      <MenuItem value="NEEDS_ATTENTION">Needs Attention</MenuItem>
                      <MenuItem value="SICK">Sick</MenuItem>
                      <MenuItem value="RECOVERING">Recovering</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Location"
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    placeholder="e.g., Living Room, Kitchen"
                  />
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Notes"
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    multiline
                    rows={3}
                    placeholder="Any additional notes about your plant..."
                  />
                </Grid>
                
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Button
                      variant="outlined"
                      component="label"
                      startIcon={<PhotoCameraIcon />}
                      disabled={uploading}
                      sx={{ minWidth: 140 }}
                    >
                      {uploading ? 'Uploading...' : 'Upload Image'}
                      <input
                        type="file"
                        hidden
                        accept="image/*"
                        onChange={handleImageUpload}
                      />
                    </Button>
                    <Typography variant="body2" color="text.secondary">
                      Or enter image URL below
                    </Typography>
                  </Box>
                </Grid>
                
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Image URL (Optional)"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                    placeholder="https://example.com/plant-image.jpg"
                  />
                </Grid>
                
                {formData.imageUrl && (
                  <Grid item xs={12}>
                    <Box sx={{ textAlign: 'center' }}>
                      <img 
                        src={formData.imageUrl} 
                        alt="Preview" 
                        style={{ maxWidth: '200px', maxHeight: '200px', borderRadius: '8px' }}
                        onError={(e) => {
                          e.target.style.display = 'none';
                          setError('Invalid image URL');
                        }}
                      />
                    </Box>
                  </Grid>
                )}
              </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 3, gap: 1 }}>
              <Button 
                onClick={() => {
                  setShowModal(false);
                  setEditingPlant(null);
                  resetForm();
                }}
                variant="outlined"
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                variant="contained"
                sx={{ bgcolor: '#2e7d32', '&:hover': { bgcolor: '#1b5e20' } }}
                disabled={uploading}
              >
                {editingPlant ? 'Update Plant' : 'Add Plant'}
              </Button>
            </DialogActions>
          </form>
        </Dialog>
      </Box>
    </Layout>
  );
};

export default Plants;