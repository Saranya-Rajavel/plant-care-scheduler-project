const https = require('https');

// Test backend API connectivity
function testAPI(endpoint, description) {
  return new Promise((resolve) => {
    const options = {
      hostname: '8080-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io',
      port: 443,
      path: endpoint,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = https.request(options, (res) => {
      console.log(`✅ ${description}: Status ${res.statusCode}`);
      resolve(res.statusCode);
    });

    req.on('error', (e) => {
      console.log(`❌ ${description}: Error - ${e.message}`);
      resolve(null);
    });

    req.setTimeout(5000, () => {
      console.log(`⏰ ${description}: Timeout`);
      req.destroy();
      resolve(null);
    });

    req.end();
  });
}

async function runTests() {
  console.log('🔍 Testing Plant Care Scheduler API Connectivity...\n');
  
  await testAPI('/api/species', 'Species API (Public)');
  await testAPI('/api/plants', 'Plants API (Requires Auth)');
  await testAPI('/api/upload/image', 'Upload API (Requires Auth)');
  
  console.log('\n🌐 Frontend should be available at:');
  console.log('https://8081-afeecfeecbeaecffeffbbbfbdfdbfcdecfafccfe.premiumproject.examly.io');
  
  console.log('\n📝 Test Accounts:');
  console.log('Plant Owner: owner@plantcare.com / owner123');
  console.log('Admin: admin@plantcare.com / admin123');
  console.log('Specialist: specialist@plantcare.com / specialist123');
}

runTests();