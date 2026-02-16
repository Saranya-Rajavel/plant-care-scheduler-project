const axios = require('axios');

const API_BASE = 'https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api';

async function testSpecialistDashboard() {
  try {
    // Wait for server to start
    await new Promise(resolve => setTimeout(resolve, 10000));
    
    // Try to login as specialist with common passwords
    const passwords = ['password123', 'specialist123', 'admin123'];
    let specialistToken = null;
    
    // Get admin token first to find specialists
    const adminLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'admin@plantcare.com',
      password: 'admin123'
    });
    
    const adminToken = adminLogin.data.token;
    
    const usersResponse = await axios.get(`${API_BASE}/admin/users`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    
    const specialists = usersResponse.data.filter(u => u.role === 'SPECIALIST' && u.isActive);
    console.log(`Found ${specialists.length} specialists`);
    
    for (const specialist of specialists) {
      for (const password of passwords) {
        try {
          const login = await axios.post(`${API_BASE}/auth/login`, {
            email: specialist.email,
            password: password
          });
          specialistToken = login.data.token;
          console.log(`Successfully logged in as ${specialist.firstName} ${specialist.lastName}`);
          break;
        } catch (e) {
          // Try next password
        }
      }
      if (specialistToken) break;
    }
    
    if (specialistToken) {
      // Test specialist consultations endpoint
      const consultationsResponse = await axios.get(`${API_BASE}/consultations/specialist`, {
        headers: { 'Authorization': `Bearer ${specialistToken}` }
      });
      
      console.log(`Specialist has ${consultationsResponse.data.length} consultations`);
      if (consultationsResponse.data.length > 0) {
        console.log('First consultation:', JSON.stringify(consultationsResponse.data[0], null, 2));
      }
    } else {
      console.log('Could not login as any specialist');
    }
    
  } catch (error) {
    console.error('Error:', error.response?.data || error.message);
  }
}

testSpecialistDashboard();