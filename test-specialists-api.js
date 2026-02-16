const axios = require('axios');

const API_BASE_URL = 'https://8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io/api';

async function testSpecialistsAPI() {
    try {
        // First login to get token
        console.log('🔐 Logging in...');
        const loginResponse = await axios.post(`${API_BASE_URL}/auth/login`, {
            email: 'john@example.com',
            password: 'password123'
        });
        
        const token = loginResponse.data.token;
        console.log('✅ Login successful');
        
        // Test specialists endpoint
        console.log('👨🌾 Fetching specialists...');
        const specialistsResponse = await axios.get(`${API_BASE_URL}/consultations/specialists`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        console.log('✅ Specialists fetched successfully:');
        console.log(JSON.stringify(specialistsResponse.data, null, 2));
        
    } catch (error) {
        console.error('❌ Error:', error.response?.data || error.message);
    }
}

testSpecialistsAPI();