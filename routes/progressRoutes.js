const express = require('express');
const router = express.Router();
const {
  submitLessonProgress,
  submitPracticeProgress,
  getLessonProgress,
  getPracticeProgress,
  getSpecificLessonProgress
} = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

// Submit lesson progress
router.post('/lesson', protect, submitLessonProgress);

// Submit practice session progress
router.post('/practice', protect, submitPracticeProgress);

// Get all lesson progress
router.get('/lessons', protect, getLessonProgress);

// Get all practice progress
router.get('/practice', protect, getPracticeProgress);

// Get specific lesson progress
router.get('/lesson/:chapterId/:lessonId', protect, getSpecificLessonProgress);

module.exports = router;
