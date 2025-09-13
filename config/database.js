const { MongoClient } = require('mongodb');

let db = null;
let client = null;

const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;
    const dbName = process.env.DB_NAME || 'taskmanager';
    
    if (!uri) {
      throw new Error('MONGODB_URI is not defined in environment variables');
    }

    console.log('🔄 Connecting to MongoDB...');
    
    client = new MongoClient(uri, {
      useUnifiedTopology: true,
    });
    
    await client.connect();
    db = client.db(dbName);
    
    // Test the connection
    await db.admin().ping();
    
    console.log('✅ Connected to MongoDB Atlas successfully');
    console.log(`📊 Database: ${dbName}`);
    
    return db;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    throw error;
  }
};

const getDB = () => {
  if (!db) {
    throw new Error('Database not initialized. Call connectDB first.');
  }
  return db;
};

const closeDB = async () => {
  try {
    if (client) {
      await client.close();
      console.log('🔌 MongoDB connection closed');
    }
  } catch (error) {
    console.error('Error closing MongoDB connection:', error);
  }
};

module.exports = {
  connectDB,
  getDB,
  closeDB
};
