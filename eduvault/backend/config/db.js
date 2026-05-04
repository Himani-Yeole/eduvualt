const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // This looks at your .env file for the URI
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ MongoDB connected via Compass/Atlas!");
  } catch (error) {
    console.error("❌ Connection Error:", error.message);
    process.exit(1); 
  }
};

module.exports = connectDB;