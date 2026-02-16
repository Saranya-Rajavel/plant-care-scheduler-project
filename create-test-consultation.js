const axios = require('axios');

const API_BASE = 'https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api';

async function createTestConsultation() {
  try {
    // Login as plant owner
    const ownerLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'john@example.com',
      password: 'password123'
    });
    
    const ownerToken = ownerLogin.data.token;
    console.log('Plant owner logged in');
    
    // Get plants
    const plantsResponse = await axios.get(`${API_BASE}/plants`, {
      headers: { 'Authorization': `Bearer ${ownerToken}` }
    });
    
    const plants = plantsResponse.data.content || [];
    console.log(`Found ${plants.length} plants`);
    
    // Get specialists
    const specialistsResponse = await axios.get(`${API_BASE}/consultations/specialists`);
    const specialists = specialistsResponse.data || [];
    console.log(`Found ${specialists.length} specialists`);
    
    if (plants.length > 0 && specialists.length > 0) {
      // Create consultation request
      const consultation = await axios.post(`${API_BASE}/consultations/request?specialistId=${specialists[0].id}&plantId=${plants[0].id}`, {}, {
        headers: { 'Authorization': `Bearer ${ownerToken}` }
      });
      
      console.log('Consultation created:', consultation.data);
    }
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

createTestConsultation();