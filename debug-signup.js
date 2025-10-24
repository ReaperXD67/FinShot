#!/usr/bin/env node

const axios = require('axios');

async function testSignup() {
  try {
    console.log('🧪 Testing Sign-up Endpoint...\n');
    
    const testData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    };
    
    console.log('📤 Sending request to: http://localhost:8000/api/auth/register');
    console.log('📋 Data:', testData);
    
    const response = await axios.post('http://localhost:8000/api/auth/register', testData, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('✅ Success!');
    console.log('📊 Status:', response.status);
    console.log('📄 Response:', response.data);
    
  } catch (error) {
    console.log('❌ Error occurred:');
    console.log('📊 Status:', error.response?.status);
    console.log('📄 Error Data:', error.response?.data);
    console.log('🔍 Full Error:', error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Make sure your backend server is running on port 8000');
      console.log('   Run: cd backend && npm run dev');
    }
  }
}

// Check if backend is running first
async function checkBackendHealth() {
  try {
    console.log('🏥 Checking backend health...');
    const response = await axios.get('http://localhost:8000');
    console.log('✅ Backend is running');
    console.log('📄 Health response:', response.data);
    console.log('');
    return true;
  } catch (error) {
    console.log('❌ Backend is not running or not accessible');
    console.log('💡 Start the backend with: cd backend && npm run dev');
    return false;
  }
}

async function main() {
  console.log('🔍 Finora Sign-up Debug Tool\n');
  
  const isBackendRunning = await checkBackendHealth();
  
  if (isBackendRunning) {
    await testSignup();
  }
  
  console.log('\n📋 Troubleshooting Steps:');
  console.log('1. Make sure backend is running: cd backend && npm run dev');
  console.log('2. Check MongoDB connection in backend/.env');
  console.log('3. Verify environment variables are set correctly');
  console.log('4. Check backend console for error messages');
  console.log('5. Try creating a .env file if it doesn\'t exist');
}

main();
