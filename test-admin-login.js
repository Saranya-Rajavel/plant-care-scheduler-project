const https = require('https');

// Test admin login
const loginData = JSON.stringify({
  email: "admin@plantcare.com",
  password: "admin123"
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

console.log('Testing admin login...');
const loginReq = https.request(loginOptions, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Admin login response:', data);
  });
});

loginReq.on('error', (e) => {
  console.error('Admin login error:', e);
});

loginReq.write(loginData);
loginReq.end();

// Test specialist registration
const registerData = JSON.stringify({
  email: "test.specialist@example.com",
  password: "password123",
  firstName: "Test",
  lastName: "Specialist",
  role: "SPECIALIST"
});

const registerOptions = {
  hostname: '8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io',
  port: 443,
  path: '/api/auth/register',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': registerData.length
  }
};

setTimeout(() => {
  console.log('\nTesting specialist registration...');
  const registerReq = https.request(registerOptions, (res) => {
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Specialist registration response:', data);
    });
  });

  registerReq.on('error', (e) => {
    console.error('Registration error:', e);
  });

  registerReq.write(registerData);
  registerReq.end();
}, 2000);