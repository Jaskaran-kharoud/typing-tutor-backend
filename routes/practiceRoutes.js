const express = require('express');
const router = express.Router();
const {
  getAllPracticeSessions,
  getPracticeSessionById,
  getPracticeSessionByNumber,
  createPracticeSession,
  updatePracticeSession,
  deletePracticeSession
} = require('../controllers/practiceController');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/admin');

// Get all practice sessions
router.get('/', protect, getAllPracticeSessions);

// Get practice session by ID
router.get('/:id', protect, getPracticeSessionById);

// Get practice session by number
router.get('/session/:number', protect, getPracticeSessionByNumber);

// Create practice session (Admin only)
router.post('/', protect, adminOnly, createPracticeSession);

// Update practice session (Admin only)
router.put('/:id', protect, adminOnly, updatePracticeSession);

// Delete practice session (Admin only)
router.delete('/:id', protect, adminOnly, deletePracticeSession);

module.exports = router;
