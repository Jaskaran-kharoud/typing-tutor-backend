const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();

const makeAdmin = async () => {
  try {
    await connectDB();
    
    // Get email from command line argument
    const email = process.argv[2];
    
    if (!email) {
      console.log('Usage: node makeAdmin.js <user-email>');
      console.log('Example: node makeAdmin.js admin@example.com');
      process.exit(1);
    }

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      console.log(`User with email ${email} not found.`);
      process.exit(1);
    }

    // Make user admin
    user.isAdmin = true;
    await user.save();

    console.log(`✅ User ${user.username} (${user.email}) is now an admin!`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

makeAdmin();
