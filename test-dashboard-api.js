const https = require('https');

function testDashboardAPIs() {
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
        console.log('✅ Login successful');
        
        // Test stats API
        testStatsAPI(token);
        // Test plants API for dashboard
        testPlantsForDashboard(token);
      } else {
        console.log('❌ Login failed:', res.statusCode, data);
      }
    });
  });

  loginReq.on('error', (e) => console.log('❌ Login error:', e.message));
  loginReq.write(loginData);
  loginReq.end();
}

function testStatsAPI(token) {
  const options = {
    hostname: '8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io',
    port: 443,
    path: '/api/plants/stats',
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
      console.log('📊 Stats API Status:', res.statusCode);
      if (res.statusCode === 200) {
        const stats = JSON.parse(data);
        console.log('📈 Stats:', stats);
      } else {
        console.log('❌ Stats Error:', data);
      }
    });
  });

  req.on('error', (e) => console.log('❌ Stats API Error:', e.message));
  req.end();
}

function testPlantsForDashboard(token) {
  const options = {
    hostname: '8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io',
    port: 443,
    path: '/api/plants?page=0&size=5',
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
      console.log('🌱 Plants API Status:', res.statusCode);
      if (res.statusCode === 200) {
        const response = JSON.parse(data);
        console.log('🌿 Plants for Dashboard:', response.totalElements, 'total plants');
        console.log('📄 Content length:', response.content?.length || 0);
      } else {
        console.log('❌ Plants Error:', data);
      }
    });
  });

  req.on('error', (e) => console.log('❌ Plants API Error:', e.message));
  req.end();
}

testDashboardAPIs();