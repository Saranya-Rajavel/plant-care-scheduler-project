const https = require('https');

// Test with actual login token
function testPlantsAPI() {
  // First login to get token
  const loginData = JSON.stringify({
    email: "owner@plantcare.com",
    password: "owner123"
  });

  const loginOptions = {
    hostname: '8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io',
    port: 443,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': loginData.length
    }
  };

  const loginReq = https.request(loginOptions, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      if (res.statusCode === 200) {
        const response = JSON.parse(data);
        const token = response.token;
        console.log('✅ Login successful, token received');
        
        // Now test plants API
        testGetPlants(token);
      } else {
        console.log('❌ Login failed:', res.statusCode, data);
      }
    });
  });

  loginReq.on('error', (e) => console.log('❌ Login error:', e.message));
  loginReq.write(loginData);
  loginReq.end();
}

function testGetPlants(token) {
  const options = {
    hostname: '8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io',
    port: 443,
    path: '/api/plants?page=0&size=10',
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  };

  const req = https.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log('🌱 Plants API Response Status:', res.statusCode);
      if (res.statusCode === 200) {
        const response = JSON.parse(data);
        console.log('📊 Total Elements:', response.totalElements);
        console.log('📄 Total Pages:', response.totalPages);
        console.log('🌿 Plants Count:', response.content?.length || 0);
        if (response.content && response.content.length > 0) {
          console.log('🌱 First Plant:', response.content[0].name);
        }
      } else {
        console.log('❌ Plants API Error:', data);
      }
    });
  });

  req.on('error', (e) => console.log('❌ Plants API Error:', e.message));
  req.end();
}

testPlantsAPI();