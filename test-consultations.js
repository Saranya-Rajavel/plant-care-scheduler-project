const axios = require('axios');

const API_BASE = 'https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api';

async function testConsultations() {
  try {
    // Login as admin to get token
    const adminLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'admin@plantcare.com',
      password: 'admin123'
    });
    
    const adminToken = adminLogin.data.token;
    console.log('Admin logged in successfully');
    
    // Get all users
    const usersResponse = await axios.get(`${API_BASE}/admin/users`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    
    const users = usersResponse.data;
    console.log(`Found ${users.length} users`);
    
    const specialists = users.filter(u => u.role === 'SPECIALIST' && u.isActive);
    const plantOwners = users.filter(u => u.role === 'PLANT_OWNER' && u.isActive);
    
    console.log(`Specialists: ${specialists.length}, Plant Owners: ${plantOwners.length}`);
    
    if (specialists.length === 0) {
      console.log('No specialists found. Creating one...');
      
      // Register a specialist
      await axios.post(`${API_BASE}/auth/register`, {
        firstName: 'Dr. Green',
        lastName: 'Thumb',
        email: 'specialist@plantcare.com',
        password: 'specialist123',
        role: 'SPECIALIST'
      });
      
      console.log('Specialist created');
    }
    
    if (plantOwners.length === 0) {
      console.log('No plant owners found. Creating one...');
      
      // Register a plant owner
      await axios.post(`${API_BASE}/auth/register`, {
        firstName: 'Plant',
        lastName: 'Lover',
        email: 'owner@plantcare.com',
        password: 'owner123',
        role: 'PLANT_OWNER'
      });
      
      console.log('Plant owner created');
    }
    
    // Login as plant owner
    const ownerLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: plantOwners.length > 0 ? plantOwners[0].email : 'owner@plantcare.com',
      password: plantOwners.length > 0 ? 'password123' : 'owner123'
    });
    
    const ownerToken = ownerLogin.data.token;
    console.log('Plant owner logged in');
    
    // Get plants
    const plantsResponse = await axios.get(`${API_BASE}/plants`, {
      headers: { 'Authorization': `Bearer ${ownerToken}` }
    });
    
    const plants = plantsResponse.data.content || [];
    console.log(`Found ${plants.length} plants`);
    
    if (plants.length > 0 && specialists.length > 0) {
      // Create a test consultation
      try {
        await axios.post(`${API_BASE}/consultations/request?specialistId=${specialists[0].id}&plantId=${plants[0].id}`, {}, {
          headers: { 'Authorization': `Bearer ${ownerToken}` }
        });
        console.log('Test consultation created');
      } catch (error) {
        console.log('Consultation might already exist or error:', error.response?.data || error.message);
      }
    }
    
    // Check specialist consultations
    if (specialists.length > 0) {
      const specialistLogin = await axios.post(`${API_BASE}/auth/login`, {
        email: specialists[0].email,
        password: 'password123'
      });
      
      const specialistToken = specialistLogin.data.token;
      
      const consultationsResponse = await axios.get(`${API_BASE}/consultations/specialist`, {
        headers: { 'Authorization': `Bearer ${specialistToken}` }
      });
      
      console.log(`Specialist has ${consultationsResponse.data.length} consultations`);
      console.log('Consultations:', JSON.stringify(consultationsResponse.data, null, 2));
    }
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

testConsultations();