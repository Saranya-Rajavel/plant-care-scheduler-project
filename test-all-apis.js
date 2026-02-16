const https = require('https');

// Test all APIs
const tests = [
  {
    name: 'Admin Login',
    data: JSON.stringify({
      email: "admin@plantcare.com",
      password: "admin123"
    }),
    path: '/api/auth/login'
  },
  {
    name: 'User Login',
    data: JSON.stringify({
      email: "saranya@example.com", 
      password: "password123"
    }),
    path: '/api/auth/login'
  },
  {
    name: 'Specialist Registration',
    data: JSON.stringify({
      email: "newspecialist@example.com",
      password: "password123",
      firstName: "New",
      lastName: "Specialist",
      role: "SPECIALIST"
    }),
    path: '/api/auth/register'
  }
];

async function runTest(test) {
  return new Promise((resolve) => {
    const options = {
      hostname: '8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io',
      port: 443,
      path: test.path,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': test.data.length
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      
      res.on('end', () => {
        console.log(`${test.name}: ${res.statusCode}`);
        if (res.statusCode !== 200) {
          console.log(`Error: ${data}`);
        }
        resolve();
      });
    });

    req.on('error', (e) => {
      console.error(`${test.name} error:`, e.message);
      resolve();
    });

    req.write(test.data);
    req.end();
  });
}

async function runAllTests() {
  for (const test of tests) {
    await runTest(test);
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
}

runAllTests();