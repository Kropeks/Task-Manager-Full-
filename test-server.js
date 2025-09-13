// Simple test to check if server can start
console.log('Testing server startup...');

try {
  require('dotenv').config();
  console.log('✅ dotenv loaded');
  
  const express = require('express');
  console.log('✅ express loaded');
  
  const cors = require('cors');
  console.log('✅ cors loaded');
  
  const { MongoClient } = require('mongodb');
  console.log('✅ mongodb loaded');
  
  console.log('Environment variables:');
  console.log('MONGODB_URI:', process.env.MONGODB_URI ? 'Set' : 'Not set');
  console.log('PORT:', process.env.PORT);
  console.log('DB_NAME:', process.env.DB_NAME);
  
  // Test MongoDB connection
  async function testConnection() {
    try {
      const client = new MongoClient(process.env.MONGODB_URI);
      await client.connect();
      console.log('✅ MongoDB connection successful');
      await client.close();
    } catch (error) {
      console.error('❌ MongoDB connection failed:', error.message);
    }
  }
  
  testConnection();
  
} catch (error) {
  console.error('❌ Error during startup test:', error.message);
}
