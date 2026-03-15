# Typing Tutor - Backend API

## Overview
RESTful API for the Typing Tutor application built with Node.js, Express, and MongoDB.

## Features
- User authentication (JWT)
- Chapter and lesson management
- Practice session management
- Progress tracking for lessons and practice sessions
- Dashboard statistics

## Tech Stack
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Steps

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file in the backend directory:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/typing-tutor
JWT_SECRET=your_secret_key_here
JWT_EXPIRE=30d
```

4. Seed the database with sample data:
```bash
npm run seed
```

5. Start the server:
```bash
# Development mode with nodemon
npm run dev

# Production mode
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `GET /api/auth/dashboard` - Get dashboard stats (protected)

### Chapters & Lessons
- `GET /api/chapters` - Get all chapters (protected)
- `GET /api/chapters/:id` - Get single chapter (protected)
- `GET /api/chapters/:chapterId/lessons/:lessonId` - Get specific lesson (protected)
- `POST /api/chapters` - Create chapter (protected)
- `PUT /api/chapters/:id` - Update chapter (protected)
- `DELETE /api/chapters/:id` - Delete chapter (protected)

### Practice Sessions
- `GET /api/practice` - Get all practice sessions (protected)
- `GET /api/practice/:id` - Get practice session by ID (protected)
- `GET /api/practice/session/:number` - Get practice session by number (protected)
- `POST /api/practice` - Create practice session (protected)
- `PUT /api/practice/:id` - Update practice session (protected)
- `DELETE /api/practice/:id` - Delete practice session (protected)

### Progress Tracking
- `POST /api/progress/lesson` - Submit lesson progress (protected)
- `POST /api/progress/practice` - Submit practice session progress (protected)
- `GET /api/progress/lessons` - Get all lesson progress (protected)
- `GET /api/progress/practice` - Get all practice progress (protected)
- `GET /api/progress/lesson/:chapterId/:lessonId` - Get specific lesson progress (protected)

## Data Models

### User
```javascript
{
  username: String,
  email: String,
  password: String (hashed),
  progress: {
    lessonsCompleted: [{
      chapterId: ObjectId,
      lessonId: ObjectId,
      bestWPM: Number,
      bestAccuracy: Number,
      attempts: Number,
      completedAt: Date
    }],
    practiceSessionsCompleted: [{
      sessionNumber: Number,
      wpm: Number,
      accuracy: Number,
      completedAt: Date
    }]
  }
}
```

### Chapter
```javascript
{
  chapterNumber: Number,
  chapterTitle: String,
  description: String,
  lessons: [{
    lessonNumber: Number,
    lessonTitle: String,
    lessonType: String, // 'intro', 'random-words', 'meaningful-words', 'sentences', 'paragraph'
    content: String,
    keysIntroduced: [String],
    duration: Number,
    description: String
  }]
}
```

### Practice Session
```javascript
{
  sessionNumber: Number (1-10),
  title: String,
  content: String,
  duration: Number,
  minWords: Number,
  description: String
}
```

## Authentication
All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Development Notes
- Password minimum length: 6 characters
- Username minimum length: 3 characters
- JWT tokens expire after 30 days (configurable)
- Admin routes are currently accessible to all authenticated users (to be restricted in future versions)
