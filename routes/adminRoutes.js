const express = require('express');
const router = express.Router();
const {
  getAdminStats,
  getAllUsers,
  getUserDetails,
  deleteUser
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { adminAuth } = require('../middleware/adminAuth');

// All routes require authentication and admin privileges
router.use(protect);
router.use(adminAuth);

// Get admin dashboard stats
router.get('/stats', getAdminStats);

// User management
router.get('/users', getAllUsers);
router.get('/users/:id', getUserDetails);
router.delete('/users/:id', deleteUser);

module.exports = router;
