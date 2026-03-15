const User = require('../models/User');
const Chapter = require('../models/Chapter');

// @desc    Submit lesson progress
// @route   POST /api/progress/lesson
// @access  Private
const submitLessonProgress = async (req, res) => {
  try {
    const { chapterId, lessonId, wpm, accuracy } = req.body;
    
    if (!chapterId || !lessonId || wpm === undefined || accuracy === undefined) {
      return res.status(400).json({ 
        message: 'Please provide chapterId, lessonId, wpm, and accuracy' 
      });
    }
    
    const user = await User.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Verify chapter and lesson exist
    const chapter = await Chapter.findById(chapterId);
    if (!chapter) {
      return res.status(404).json({ message: 'Chapter not found' });
    }
    
    const lesson = chapter.lessons.id(lessonId);
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }
    
    // Check if user has already completed this lesson
    const existingProgress = user.progress.lessonsCompleted.find(
      lp => lp.chapterId.toString() === chapterId && lp.lessonId.toString() === lessonId
    );
    
    if (existingProgress) {
      // Update if new scores are better
      if (wpm > existingProgress.bestWPM || accuracy > existingProgress.bestAccuracy) {
        existingProgress.bestWPM = Math.max(wpm, existingProgress.bestWPM);
        existingProgress.bestAccuracy = Math.max(accuracy, existingProgress.bestAccuracy);
        existingProgress.attempts += 1;
        existingProgress.completedAt = new Date();
      } else {
        existingProgress.attempts += 1;
      }
    } else {
      // Add new lesson progress
      user.progress.lessonsCompleted.push({
        chapterId,
        lessonId,
        bestWPM: wpm,
        bestAccuracy: accuracy,
        attempts: 1
      });
    }
    
    await user.save();
    
    res.json({
      message: 'Lesson progress saved',
      progress: user.progress.lessonsCompleted
    });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Submit practice session progress
// @route   POST /api/progress/practice
// @access  Private
const submitPracticeProgress = async (req, res) => {
  try {
    const { sessionNumber, wpm, accuracy } = req.body;
    
    if (!sessionNumber || wpm === undefined || accuracy === undefined) {
      return res.status(400).json({ 
        message: 'Please provide sessionNumber, wpm, and accuracy' 
      });
    }
    
    if (sessionNumber < 1 || sessionNumber > 10) {
      return res.status(400).json({ 
        message: 'Session number must be between 1 and 10' 
      });
    }
    
    const user = await User.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    // Add practice session completion
    user.progress.practiceSessionsCompleted.push({
      sessionNumber,
      wpm,
      accuracy
    });
    
    await user.save();
    
    res.json({
      message: 'Practice session progress saved',
      progress: user.progress.practiceSessionsCompleted,
      dashboardStats: user.getDashboardStats()
    });
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user's lesson progress
// @route   GET /api/progress/lessons
// @access  Private
const getLessonProgress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('progress.lessonsCompleted.chapterId');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user.progress.lessonsCompleted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get user's practice session progress
// @route   GET /api/progress/practice
// @access  Private
const getPracticeProgress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user.progress.practiceSessionsCompleted);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get progress for specific lesson
// @route   GET /api/progress/lesson/:chapterId/:lessonId
// @access  Private
const getSpecificLessonProgress = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const progress = user.progress.lessonsCompleted.find(
      lp => lp.chapterId.toString() === req.params.chapterId && 
            lp.lessonId.toString() === req.params.lessonId
    );
    
    if (progress) {
      res.json(progress);
    } else {
      res.json({ message: 'No progress found for this lesson', progress: null });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  submitLessonProgress,
  submitPracticeProgress,
  getLessonProgress,
  getPracticeProgress,
  getSpecificLessonProgress
};
