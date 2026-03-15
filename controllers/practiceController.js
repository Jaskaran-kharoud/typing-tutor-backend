const PracticeSession = require('../models/PracticeSession');

// @desc    Get all practice sessions
// @route   GET /api/practice
// @access  Private
const getAllPracticeSessions = async (req, res) => {
  try {
    const language = req.query.language || req.headers['x-language'] || 'english';
    const sessions = await PracticeSession.find({ language }).sort({ sessionNumber: 1 });
    res.json(sessions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single practice session
// @route   GET /api/practice/:id
// @access  Private
const getPracticeSessionById = async (req, res) => {
  try {
    const session = await PracticeSession.findById(req.params.id);
    
    if (session) {
      res.json(session);
    } else {
      res.status(404).json({ message: 'Practice session not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get practice session by number
// @route   GET /api/practice/session/:number
// @access  Private
const getPracticeSessionByNumber = async (req, res) => {
  try {
    const language = req.query.language || req.headers['x-language'] || 'english';
    const session = await PracticeSession.findOne({ 
      sessionNumber: parseInt(req.params.number),
      language
    });
    
    if (session) {
      res.json(session);
    } else {
      res.status(404).json({ message: 'Practice session not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create practice session (Admin)
// @route   POST /api/practice
// @access  Private/Admin
const createPracticeSession = async (req, res) => {
  try {
    const { sessionNumber, title, content, duration, minWords, description } = req.body;
    
    const session = await PracticeSession.create({
      sessionNumber,
      title,
      content,
      duration: duration || 10,
      minWords: minWords || 800,
      description
    });
    
    res.status(201).json(session);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update practice session (Admin)
// @route   PUT /api/practice/:id
// @access  Private/Admin
const updatePracticeSession = async (req, res) => {
  try {
    const session = await PracticeSession.findById(req.params.id);
    
    if (session) {
      session.title = req.body.title || session.title;
      session.content = req.body.content || session.content;
      session.duration = req.body.duration || session.duration;
      session.minWords = req.body.minWords || session.minWords;
      session.description = req.body.description || session.description;
      
      const updatedSession = await session.save();
      res.json(updatedSession);
    } else {
      res.status(404).json({ message: 'Practice session not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete practice session (Admin)
// @route   DELETE /api/practice/:id
// @access  Private/Admin
const deletePracticeSession = async (req, res) => {
  try {
    const session = await PracticeSession.findById(req.params.id);
    
    if (session) {
      await session.deleteOne();
      res.json({ message: 'Practice session removed' });
    } else {
      res.status(404).json({ message: 'Practice session not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getAllPracticeSessions,
  getPracticeSessionById,
  getPracticeSessionByNumber,
  createPracticeSession,
  updatePracticeSession,
  deletePracticeSession
};
