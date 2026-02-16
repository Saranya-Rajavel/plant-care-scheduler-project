const axios = require('axios');

const API_BASE = 'https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api';

// Login credentials for Saranya
const loginData = {
  email: 'saranya@example.com',
  password: 'password123'
};

const plantNames = [
  'Sunny Monstera', 'Office Snake Plant', 'Kitchen Basil', 'Bedroom Pothos', 'Living Room Fiddle',
  'Bathroom Peace Lily', 'Balcony Lavender', 'Study ZZ Plant', 'Dining Rubber Plant', 'Hallway Spider Plant',
  'Garden Tomato', 'Window Aloe Vera', 'Patio Mint', 'Desk Cactus', 'Corner Philodendron',
  'Shelf Boston Fern', 'Hanging Ivy', 'Floor Dracaena', 'Counter Jade Plant', 'Entrance Bamboo',
  'Terrace Rosemary', 'Closet Air Plant', 'Nursery Baby Tears', 'Garage Hosta', 'Attic Christmas Cactus'
];

const locations = [
  'Living Room', 'Bedroom', 'Kitchen', 'Bathroom', 'Office', 'Balcony', 'Garden', 'Study',
  'Dining Room', 'Hallway', 'Patio', 'Window Sill', 'Desk', 'Corner', 'Shelf', 'Hanging',
  'Floor', 'Counter', 'Entrance', 'Terrace', 'Closet', 'Nursery', 'Garage', 'Attic', 'Porch'
];

const healthStatuses = ['HEALTHY', 'HEALTHY', 'HEALTHY', 'NEEDS_ATTENTION', 'NEEDS_ATTENTION', 'SICK', 'RECOVERING'];

const notes = [
  'Growing beautifully with regular care', 'Needs repotting soon', 'Perfect for beginners',
  'Showing signs of overwatering', 'Recently pruned and looking fresh', 'Recovering from pest treatment',
  'Excellent air purifier', 'Low maintenance and thriving', 'Blooming season approaching',
  'Needs more sunlight', 'Perfect humidity levels', 'Recently fertilized',
  'Propagated from mother plant', 'Gift from a friend', 'Rare variety specimen',
  'Fast growing and healthy', 'Seasonal dormancy period', 'Needs pest inspection',
  'Recently repotted', 'Showing new growth', 'Drought tolerant variety',
  'Fragrant leaves when touched', 'Produces small flowers', 'Climbing variety',
  'Compact desktop size'
];

async function addDummyPlants() {
  try {
    console.log('Logging in...');
    const loginResponse = await axios.post(`${API_BASE}/auth/login`, loginData);
    const token = loginResponse.data.token;
    
    console.log('Login successful, token received');
    
    // Get available species
    console.log('Fetching species...');
    const speciesResponse = await axios.get(`${API_BASE}/species`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    const species = speciesResponse.data;
    console.log(`Found ${species.length} species`);
    
    if (species.length === 0) {
      console.log('No species found, cannot create plants');
      return;
    }
    
    // Add 20 plants
    console.log('Adding 20 dummy plants...');
    for (let i = 0; i < 20; i++) {
      const plantData = {
        name: plantNames[i % plantNames.length],
        speciesId: species[i % species.length].id,
        healthStatus: healthStatuses[i % healthStatuses.length],
        location: locations[i % locations.length],
        notes: notes[i % notes.length],
        imageUrl: ''
      };
      
      try {
        await axios.post(`${API_BASE}/plants`, plantData, {
          headers: { Authorization: `Bearer ${token}` }
        });
        console.log(`Added plant ${i + 1}: ${plantData.name}`);
      } catch (error) {
        console.error(`Error adding plant ${i + 1}:`, error.response?.data || error.message);
      }
      
      // Small delay to avoid overwhelming the server
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    
    console.log('Finished adding dummy plants!');
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

addDummyPlants();