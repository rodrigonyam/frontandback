const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // For development without MongoDB, use in-memory data
    if (process.env.NODE_ENV === 'development' && !process.env.MONGODB_URI) {
      console.log('Running in development mode without MongoDB');
      return;
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log('MongoDB connection failed, using in-memory data store');
    console.log('To use MongoDB, make sure it is running and MONGODB_URI is set correctly');
  }
};

module.exports = connectDB;
