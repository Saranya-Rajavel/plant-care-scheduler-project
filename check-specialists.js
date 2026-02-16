const axios = require('axios');

const API_BASE = 'https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api';

async function checkSpecialists() {
  try {
    // Get specialists without auth
    const specialistsResponse = await axios.get(`${API_BASE}/consultations/specialists`);
    const specialists = specialistsResponse.data || [];
    console.log(`Found ${specialists.length} specialists:`);
    specialists.forEach(s => console.log(`- ${s.firstName} ${s.lastName} (ID: ${s.id})`));
    
    // Login as admin to check all users
    const adminLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'admin@plantcare.com',
      password: 'admin123'
    });
    
    const adminToken = adminLogin.data.token;
    
    const usersResponse = await axios.get(`${API_BASE}/admin/users`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    
    const users = usersResponse.data;
    const allSpecialists = users.filter(u => u.role === 'SPECIALIST');
    console.log(`\nAll specialists in system: ${allSpecialists.length}`);
    allSpecialists.forEach(s => console.log(`- ${s.firstName} ${s.lastName} (Active: ${s.isActive})`));
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

checkSpecialists();