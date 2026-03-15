const User = require('../models/User');

// For now, we'll use a simple admin check
// You can enhance this by adding an isAdmin field to User model
const adminAuth = async (req, res, next) => {
  try {
    // Check if user is authenticated first
    if (!req.user) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    // For now, check if user email contains 'admin' or matches a specific email
    // You can change this logic as needed
    const adminEmails = ['admin@typingtutor.com', 'admin@gmail.com'];
    
    if (adminEmails.includes(req.user.email.toLowerCase()) || req.user.email.toLowerCase().includes('admin')) {
      next();
    } else {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { adminAuth };
