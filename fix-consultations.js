const axios = require('axios');

const API_BASE = 'https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api';

async function fixConsultations() {
  try {
    // Login as admin
    const adminLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'admin@plantcare.com',
      password: 'admin123'
    });
    
    const adminToken = adminLogin.data.token;
    
    // Get all users
    const usersResponse = await axios.get(`${API_BASE}/admin/users`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    
    const users = usersResponse.data;
    const specialists = users.filter(u => u.role === 'SPECIALIST');
    
    console.log(`Found ${specialists.length} specialists`);
    
    // Activate all specialists
    for (const specialist of specialists) {
      if (!specialist.isActive) {
        await axios.put(`${API_BASE}/admin/users/${specialist.id}/toggle-active`, {}, {
          headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        console.log(`Activated: ${specialist.firstName} ${specialist.lastName}`);
      }
    }
    
    // Test specialists endpoint
    const specialistsResponse = await axios.get(`${API_BASE}/consultations/specialists`);
    console.log(`Active specialists: ${specialistsResponse.data.length}`);
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

fixConsultations();