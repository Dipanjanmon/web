#!/usr/bin/env node

// Test script for backend setup
const axios = require('axios');

const API_BASE_URL = 'http://localhost:3001';

async function testBackend() {
    console.log('🧪 Testing Portfolio Backend API...\n');

    try {
        // Test 1: Health Check
        console.log('1️⃣ Testing health endpoint...');
        const healthResponse = await axios.get(`${API_BASE_URL}/api/health`);
        console.log('✅ Health check passed:', healthResponse.data);
        console.log('');

        // Test 2: Contact Form
        console.log('2️⃣ Testing contact form submission...');
        const testData = {
            from_name: 'Test User',
            from_email: 'test@example.com',
            subject: 'Test Message from Backend Setup',
            message: 'This is a test message to verify the backend is working correctly. If you receive this email, your contact form backend is properly configured!'
        };

        const contactResponse = await axios.post(`${API_BASE_URL}/api/contact`, testData);
        console.log('✅ Contact form test passed:', contactResponse.data);
        console.log('📧 Check your email inbox for the test message!');
        console.log('');

        console.log('🎉 All tests passed! Your backend is working correctly.');

    } catch (error) {
        console.error('❌ Test failed:');
        
        if (error.code === 'ECONNREFUSED') {
            console.log('💡 Solution: Make sure your backend server is running:');
            console.log('   cd backend && npm run dev');
        } else if (error.response) {
            console.log('Status:', error.response.status);
            console.log('Error:', error.response.data);
            
            if (error.response.status === 500) {
                console.log('💡 This might be an email configuration issue.');
                console.log('   Check your .env file and Gmail app password.');
            }
        } else {
            console.log('Error:', error.message);
        }
    }
}

// Run tests
testBackend();