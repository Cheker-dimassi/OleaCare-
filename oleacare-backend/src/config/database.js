// Database connection configuration
const mongoose = require('mongoose');
const { Sequelize } = require('sequelize');

// MongoDB Connection (for time-series IoT data)
const connectMongoDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI ||
      'mongodb://localhost:27017/oleacare';

    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message);
    throw error;
  }
};

// PostgreSQL (or local SQLite for dev) Connection
const sequelize = new Sequelize(
  process.env.POSTGRES_DB || 'oleacare',
  process.env.POSTGRES_USER || 'postgres',
  process.env.POSTGRES_PASSWORD || 'password',
  {
    host: process.env.POSTGRES_HOST || 'localhost',
    port: process.env.POSTGRES_PORT || 5432,
    dialect: 'sqlite', // Use sqlite locally to avoid painful PostgreSQL setup
    storage: './oleacare-dev.sqlite',
    logging: false,
  }
);

const connectPostgreSQL = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL connected successfully');

    // Auto-create tables if they don't exist (safe: never drops data)
    await sequelize.sync({ force: false, alter: false });
    console.log('✅ PostgreSQL tables ready');
  } catch (error) {
    console.error('❌ PostgreSQL connection failed:', error.message);
    throw error; // Let the caller (server.js) decide whether to crash
  }
};

module.exports = {
  connectMongoDB,
  connectPostgreSQL,
  sequelize,
  mongoose
};
