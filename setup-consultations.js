const axios = require('axios');

const API_BASE = 'https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api';

async function setupConsultations() {
  try {
    console.log('Setting up consultation system...');
    
    // 1. Register a specialist if none exists
    try {
      await axios.post(`${API_BASE}/auth/register`, {
        firstName: 'Dr. Green',
        lastName: 'Thumb',
        email: 'specialist@plantcare.com',
        password: 'password123',
        role: 'SPECIALIST'
      });
      console.log('✓ Specialist registered');
    } catch (e) {
      console.log('Specialist might already exist');
    }
    
    // 2. Login as admin to activate specialist
    const adminLogin = await axios.post(`${API_BASE}/auth/login`, {
      email: 'admin@plantcare.com',
      password: 'admin123'
    });
    
    const adminToken = adminLogin.data.token;
    console.log('✓ Admin logged in');
    
    // 3. Get all users and activate specialists
    const usersResponse = await axios.get(`${API_BASE}/admin/users`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    
    const users = usersResponse.data;
    const specialists = users.filter(u => u.role === 'SPECIALIST');
    
    for (const specialist of specialists) {
      if (!specialist.isActive) {
        await axios.put(`${API_BASE}/admin/users/${specialist.id}/toggle-active`, {}, {
          headers: { 'Authorization': `Bearer ${adminToken}` }
        });
        console.log(`✓ Activated specialist: ${specialist.firstName} ${specialist.lastName}`);
      }
    }
    
    // 4. Test specialists endpoint
    const specialistsResponse = await axios.get(`${API_BASE}/consultations/specialists`);
    console.log(`✓ Found ${specialistsResponse.data.length} active specialists`);
    
    // 5. Create a test consultation
    const plantOwners = users.filter(u => u.role === 'PLANT_OWNER' && u.isActive);
    if (plantOwners.length > 0 && specialists.length > 0) {
      const ownerLogin = await axios.post(`${API_BASE}/auth/login`, {
        email: plantOwners[0].email,
        password: 'password123'
      });
      
      const ownerToken = ownerLogin.data.token;
      
      const plantsResponse = await axios.get(`${API_BASE}/plants`, {
        headers: { 'Authorization': `Bearer ${ownerToken}` }
      });
      
      const plants = plantsResponse.data.content || [];
      
      if (plants.length > 0) {
        try {
          await axios.post(`${API_BASE}/consultations/request?specialistId=${specialists[0].id}&plantId=${plants[0].id}`, {}, {
            headers: { 'Authorization': `Bearer ${ownerToken}` }
          });
          console.log('✓ Test consultation created');
        } catch (e) {
          console.log('Consultation might already exist');
        }
      }
    }
    
    console.log('✅ Consultation system setup complete!');
    
  } catch (error) {
    console.error('❌ Error:', error.response?.data || error.message);
  }
}

setupConsultations();