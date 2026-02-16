const axios = require('axios');

const API_BASE = 'https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api';

async function testSpecialistLogin() {
  try {
    // Test specialist login
    const specialistLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'jane.smith@plantcare.com',
      password: 'specialist123'
    });
    
    console.log('✓ Specialist logged in successfully');
    const token = specialistLogin.data.token;
    
    // Get specialist consultations
    const consultations = await axios.get(`${API_BASE}/consultations/specialist`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    
    console.log(`✓ Found ${consultations.data.length} consultations for specialist`);
    
    if (consultations.data.length > 0) {
      console.log('First consultation:', {
        id: consultations.data[0].id,
        status: consultations.data[0].status,
        plantName: consultations.data[0].plant?.name,
        clientName: `${consultations.data[0].client?.firstName} ${consultations.data[0].client?.lastName}`
      });
    }
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

// Wait for server to start then test
setTimeout(testSpecialistLogin, 15000);