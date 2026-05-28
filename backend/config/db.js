const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // MongoDB connection string - local MongoDB
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/connectsphere';
    
    await mongoose.connect(mongoURI);
    
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
