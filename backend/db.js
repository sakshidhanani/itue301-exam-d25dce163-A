// MongoDB connection helper for Task 5 (Mongoose implementation).
// Reads the connection string from .env — never hardcode it.
const mongoose = require('mongoose');

async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error('MONGO_URI is not set. Copy .env.example to .env and fill it in.');
  }

  await mongoose.connect(uri);
  console.log('MongoDB connected:', mongoose.connection.host);
}

module.exports = connectDB;
