const Chapter = require('../models/Chapter');

// @desc    Get all chapters with lessons
// @route   GET /api/chapters
// @access  Private
const getAllChapters = async (req, res) => {
  try {
     const language = req.query.language || req.headers['x-language'] || 'english';
    const chapters = await Chapter.find({ language }).sort({ chapterNumber: 1 });
    res.json(chapters);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });  }
};

// @desc    Get single chapter by ID
// @route   GET /api/chapters/:id
// @access  Private
const getChapterById = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.id);
    
    if (chapter) {
      res.json(chapter);
    } else {
      res.status(404).json({ message: 'Chapter not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single lesson from a chapter
// @route   GET /api/chapters/:chapterId/lessons/:lessonId
// @access  Private
const getLessonById = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.chapterId);
    
    if (!chapter) {
      return res.status(404).json({ message: 'Chapter not found' });
    }
    
    const lesson = chapter.lessons.id(req.params.lessonId);
    
    if (lesson) {
      res.json({
        chapter: {
          _id: chapter._id,
          chapterNumber: chapter.chapterNumber,
          chapterTitle: chapter.chapterTitle
        },
        lesson
      });
    } else {
      res.status(404).json({ message: 'Lesson not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create new chapter (Admin)
// @route   POST /api/chapters
// @access  Private/Admin
const createChapter = async (req, res) => {
  try {
    const { chapterNumber, chapterTitle, description, lessons } = req.body;
    
    const chapter = await Chapter.create({
      chapterNumber,
      chapterTitle,
      description,
      lessons: lessons || []
    });
    
    res.status(201).json(chapter);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update chapter (Admin)
// @route   PUT /api/chapters/:id
// @access  Private/Admin
const updateChapter = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.id);
    
    if (chapter) {
      chapter.chapterTitle = req.body.chapterTitle || chapter.chapterTitle;
      chapter.description = req.body.description || chapter.description;
      chapter.lessons = req.body.lessons || chapter.lessons;
      
      const updatedChapter = await chapter.save();
      res.json(updatedChapter);
    } else {
      res.status(404).json({ message: 'Chapter not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete chapter (Admin)
// @route   DELETE /api/chapters/:id
// @access  Private/Admin
const deleteChapter = async (req, res) => {
  try {
    const chapter = await Chapter.findById(req.params.id);
    
    if (chapter) {
      await chapter.deleteOne();
      res.json({ message: 'Chapter removed' });
    } else {
      res.status(404).json({ message: 'Chapter not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getAllChapters,
  getChapterById,
  getLessonById,
  createChapter,
  updateChapter,
  deleteChapter
};
