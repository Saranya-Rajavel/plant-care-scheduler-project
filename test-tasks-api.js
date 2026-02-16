const https = require('https');

// Test login first
const loginData = JSON.stringify({
  email: "john@example.com",
  password: "password123"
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

console.log('Testing login...');
const loginReq = https.request(loginOptions, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Login response:', data);
    try {
      const loginResponse = JSON.parse(data);
      const token = loginResponse.token;
      
      if (token) {
        console.log('Login successful, testing tasks API...');
        
        // Test tasks API
        const tasksOptions = {
          hostname: '8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io',
          port: 443,
          path: '/api/tasks',
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        };
        
        const tasksReq = https.request(tasksOptions, (tasksRes) => {
          let tasksData = '';
          tasksRes.on('data', (chunk) => {
            tasksData += chunk;
          });
          
          tasksRes.on('end', () => {
            console.log('Tasks API response:', tasksData);
            
            // Test upcoming tasks API
            const upcomingOptions = {
              hostname: '8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io',
              port: 443,
              path: '/api/tasks/upcoming',
              method: 'GET',
              headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
              }
            };
            
            const upcomingReq = https.request(upcomingOptions, (upcomingRes) => {
              let upcomingData = '';
              upcomingRes.on('data', (chunk) => {
                upcomingData += chunk;
              });
              
              upcomingRes.on('end', () => {
                console.log('Upcoming tasks API response:', upcomingData);
              });
            });
            
            upcomingReq.on('error', (e) => {
              console.error('Upcoming tasks API error:', e);
            });
            
            upcomingReq.end();
          });
        });
        
        tasksReq.on('error', (e) => {
          console.error('Tasks API error:', e);
        });
        
        tasksReq.end();
      }
    } catch (e) {
      console.error('Error parsing login response:', e);
    }
  });
});

loginReq.on('error', (e) => {
  console.error('Login error:', e);
});

loginReq.write(loginData);
loginReq.end();