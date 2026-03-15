const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const lessonProgressSchema = new mongoose.Schema({
  chapterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Chapter',
    required: true
  },
  lessonId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  bestWPM: {
    type: Number,
    default: 0
  },
  bestAccuracy: {
    type: Number,
    default: 0
  },
  attempts: {
    type: Number,
    default: 0
  },
  completedAt: {
    type: Date,
    default: Date.now
  }
});

const practiceSessionSchema = new mongoose.Schema({
  sessionNumber: {
    type: Number,
    required: true,
    min: 1,
    max: 10
  },
  wpm: {
    type: Number,
    required: true
  },
  accuracy: {
    type: Number,
    required: true
  },
  completedAt: {
    type: Date,
    default: Date.now
  }
});

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  isAdmin: {
    type: Boolean,
    default: false
  },
  progress: {
    lessonsCompleted: [lessonProgressSchema],
    practiceSessionsCompleted: [practiceSessionSchema]
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) {
    return next();
  }
  
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Method to compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Method to get dashboard stats
userSchema.methods.getDashboardStats = function() {
  const lessonsCompleted = this.progress.lessonsCompleted.length;
  const practiceSessionsCompleted = this.progress.practiceSessionsCompleted.length;
  
  let avgWPM = 0;
  let avgAccuracy = 0;
  
  if (practiceSessionsCompleted > 0) {
    const totalWPM = this.progress.practiceSessionsCompleted.reduce((sum, session) => sum + session.wpm, 0);
    const totalAccuracy = this.progress.practiceSessionsCompleted.reduce((sum, session) => sum + session.accuracy, 0);
    
    avgWPM = (totalWPM / practiceSessionsCompleted).toFixed(2);
    avgAccuracy = (totalAccuracy / practiceSessionsCompleted).toFixed(2);
  }
  
  return {
    lessonsCompleted,
    practiceSessionsCompleted,
    avgWPM: parseFloat(avgWPM),
    avgAccuracy: parseFloat(avgAccuracy)
  };
};

module.exports = mongoose.model('User', userSchema);
