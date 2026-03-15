const mongoose = require('mongoose');

const LessonSchema = new mongoose.Schema({
  lessonNumber: {
    type: Number,
    required: true
  },
  lessonTitle: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  lessonType: {
    type: String,
    enum: ['intro', 'random-words', 'meaningful-words', 'sentences', 'paragraph'],
    required: true
  },
  content: {
    type: String,
    required: true
  },
  targetKeys: [String] // Keys to master in this lesson
});

const ChapterSchema = new mongoose.Schema({
  language: {
    type: String,
    required: true,
    enum: ['english', 'punjabi', 'hindi', 'marathi', 'urdu'],
    index: true // Index for faster queries
  },
  chapterNumber: {
    type: Number,
    required: true
  },
  chapterTitle: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  targetKeys: {
    type: [String],
    required: true
  },
  lessons: [LessonSchema],
  order: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Compound index: language + chapterNumber must be unique
ChapterSchema.index({ language: 1, chapterNumber: 1 }, { unique: true });

module.exports = mongoose.model('Chapter', ChapterSchema);
