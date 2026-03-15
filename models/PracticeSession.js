const mongoose = require('mongoose');

const PracticeSessionSchema = new mongoose.Schema({
  language: {
    type: String,
    required: true,
    enum: ['english', 'punjabi', 'hindi', 'marathi', 'urdu'],
    index: true
  },
  sessionNumber: {
    type: Number,
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  targetKeys: [String], // Keys focused in this session
  minAccuracy: {
    type: Number,
    default: 80
  },
  minWPM: {
    type: Number,
    default: 20
  },
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Compound index: language + sessionNumber must be unique
PracticeSessionSchema.index({ language: 1, sessionNumber: 1 }, { unique: true });

module.exports = mongoose.model('PracticeSession', PracticeSessionSchema);
