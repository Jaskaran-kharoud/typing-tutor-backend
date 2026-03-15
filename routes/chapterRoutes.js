const express = require('express');
const router = express.Router();
const {
  getAllChapters,
  getChapterById,
  getLessonById,
  createChapter,
  updateChapter,
  deleteChapter
} = require('../controllers/chapterController');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/admin');

// Get all chapters
router.get('/', protect, getAllChapters);

// Get single chapter
router.get('/:id', protect, getChapterById);

// Get single lesson
router.get('/:chapterId/lessons/:lessonId', protect, getLessonById);

// Create chapter (Admin only)
router.post('/', protect, adminOnly, createChapter);

// Update chapter (Admin only)
router.put('/:id', protect, adminOnly, updateChapter);

// Delete chapter (Admin only)
router.delete('/:id', protect, adminOnly, deleteChapter);

module.exports = router;
