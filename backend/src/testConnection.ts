import 'dotenv/config';
import mongoose from 'mongoose';
import { Env } from './config/env.config';

async function testConnection() {
  try {
    await mongoose.connect(Env.MONGO_URI);
    console.log('Successfully connected to MongoDB!');
    
    // List all collections in the database
    const db = mongoose.connection.db;
    if (!db) {
      console.warn('No database connection available to list collections.');
    } else {
      const collections = await db.listCollections().toArray();
      console.log('Available collections:', collections.map(c => c.name));
    }
    
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  } finally {
    await mongoose.disconnect();
  }
}

testConnection();