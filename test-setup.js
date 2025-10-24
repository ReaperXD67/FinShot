#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Finora Setup Verification\n');

// Check if environment files exist
const backendEnv = path.join(__dirname, 'backend', '.env');
const clientEnv = path.join(__dirname, 'client', '.env');

console.log('📁 Environment Files:');
console.log(`Backend .env: ${fs.existsSync(backendEnv) ? '✅ Found' : '❌ Missing - Copy from backend/env.example'}`);
console.log(`Client .env: ${fs.existsSync(clientEnv) ? '✅ Found' : '❌ Missing - Copy from client/env.example'}`);

// Check if node_modules exist
const backendNodeModules = path.join(__dirname, 'backend', 'node_modules');
const clientNodeModules = path.join(__dirname, 'client', 'node_modules');

console.log('\n📦 Dependencies:');
console.log(`Backend node_modules: ${fs.existsSync(backendNodeModules) ? '✅ Installed' : '❌ Run: cd backend && npm install'}`);
console.log(`Client node_modules: ${fs.existsSync(clientNodeModules) ? '✅ Installed' : '❌ Run: cd client && npm install'}`);

// Check package.json files
const backendPackage = path.join(__dirname, 'backend', 'package.json');
const clientPackage = path.join(__dirname, 'client', 'package.json');

console.log('\n📋 Package Files:');
console.log(`Backend package.json: ${fs.existsSync(backendPackage) ? '✅ Found' : '❌ Missing'}`);
console.log(`Client package.json: ${fs.existsSync(clientPackage) ? '✅ Found' : '❌ Missing'}`);

console.log('\n🚀 Next Steps:');
console.log('1. Copy environment files:');
console.log('   - cp backend/env.example backend/.env');
console.log('   - cp client/env.example client/.env');
console.log('2. Install dependencies:');
console.log('   - cd backend && npm install');
console.log('   - cd client && npm install');
console.log('3. Start MongoDB (local or Atlas)');
console.log('4. Run the application:');
console.log('   - Backend: cd backend && npm run dev');
console.log('   - Frontend: cd client && npm run dev');
console.log('5. Visit http://localhost:5173');

console.log('\n📖 For detailed instructions, see SETUP_INSTRUCTIONS.md');
