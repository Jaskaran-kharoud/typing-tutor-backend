const User = require('../models/User');
const Chapter = require('../models/Chapter');
const PracticeSession = require('../models/PracticeSession');

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalChapters = await Chapter.countDocuments();
    const totalPracticeSessions = await PracticeSession.countDocuments();
    
    // Get total lessons across all chapters
    const chapters = await Chapter.find();
    const totalLessons = chapters.reduce((sum, chapter) => sum + chapter.lessons.length, 0);
    
    // Get recent users (last 10)
    const recentUsers = await User.find()
      .select('username email createdAt')
      .sort({ createdAt: -1 })
      .limit(10);
    
    // Calculate average progress
    const users = await User.find();
    let totalLessonsCompleted = 0;
    let totalPracticeCompleted = 0;
    
    users.forEach(user => {
      totalLessonsCompleted += user.progress.lessonsCompleted.length;
      totalPracticeCompleted += user.progress.practiceSessionsCompleted.length;
    });
    
    const avgLessonsPerUser = totalUsers > 0 ? (totalLessonsCompleted / totalUsers).toFixed(1) : 0;
    const avgPracticePerUser = totalUsers > 0 ? (totalPracticeCompleted / totalUsers).toFixed(1) : 0;
    
    res.json({
      totalUsers,
      totalChapters,
      totalLessons,
      totalPracticeSessions,
      totalLessonsCompleted,
      totalPracticeCompleted,
      avgLessonsPerUser,
      avgPracticePerUser,
      recentUsers
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all users with their progress
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 });
    
    const usersWithStats = users.map(user => ({
      _id: user._id,
      username: user.username,
      email: user.email,
      createdAt: user.createdAt,
      lessonsCompleted: user.progress.lessonsCompleted.length,
      practiceSessionsCompleted: user.progress.practiceSessionsCompleted.length,
      dashboardStats: user.getDashboardStats()
    }));
    
    res.json(usersWithStats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get single user details
// @route   GET /api/admin/users/:id
// @access  Private/Admin
const getUserDetails = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('progress.lessonsCompleted.chapterId');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    await user.deleteOne();
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getAdminStats,
  getAllUsers,
  getUserDetails,
  deleteUser
};
