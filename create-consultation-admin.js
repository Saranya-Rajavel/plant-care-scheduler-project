const axios = require('axios');

const API_BASE = 'https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api';

async function createConsultationAsAdmin() {
  try {
    // Login as admin
    const adminLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'admin@plantcare.com',
      password: 'admin123'
    });
    
    const adminToken = adminLogin.data.token;
    console.log('Admin logged in');
    
    // Get all users
    const usersResponse = await axios.get(`${API_BASE}/admin/users`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    
    const users = usersResponse.data;
    const specialists = users.filter(u => u.role === 'SPECIALIST' && u.isActive);
    const plantOwners = users.filter(u => u.role === 'PLANT_OWNER' && u.isActive);
    
    console.log(`Found ${specialists.length} specialists, ${plantOwners.length} plant owners`);
    
    if (specialists.length > 0 && plantOwners.length > 0) {
      // Login as plant owner
      const ownerLogin = await axios.post(`${API_BASE}/auth/login`, {
        email: plantOwners[0].email,
        password: 'password123'
      });
      
      const ownerToken = ownerLogin.data.token;
      console.log(`Logged in as ${plantOwners[0].firstName}`);
      
      // Get plants
      const plantsResponse = await axios.get(`${API_BASE}/plants`, {
        headers: { 'Authorization': `Bearer ${ownerToken}` }
      });
      
      const plants = plantsResponse.data.content || [];
      console.log(`Found ${plants.length} plants`);
      
      if (plants.length > 0) {
        // Create consultation
        const consultation = await axios.post(`${API_BASE}/consultations/request?specialistId=${specialists[0].id}&plantId=${plants[0].id}`, {}, {
          headers: { 'Authorization': `Bearer ${ownerToken}` }
        });
        
        console.log('Consultation created successfully!');
        
        // Now check specialist dashboard
        const specialistLogin = await axios.post(`${API_BASE}/auth/login`, {
          email: specialists[0].email,
          password: 'password123'
        });
        
        const specialistToken = specialistLogin.data.token;
        
        const consultationsResponse = await axios.get(`${API_BASE}/consultations/specialist`, {
          headers: { 'Authorization': `Bearer ${specialistToken}` }
        });
        
        console.log(`Specialist now has ${consultationsResponse.data.length} consultations`);
      }
    }
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

createConsultationAsAdmin();