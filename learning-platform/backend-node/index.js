const express = require('express');
const cors = require('cors');
const redis = require('redis');
const { Pool } = require('pg');
require('dotenv').config({ path: '../.env' }); // Load from root

const app = express();
const PORT = process.env.PORT || 3001;

// Database connection
const pool = new Pool({
  user: process.env.POSTGRES_USER,
  host: process.env.POSTGRES_HOST,
  database: process.env.POSTGRES_DB,
  password: process.env.POSTGRES_PASSWORD,
  port: process.env.POSTGRES_PORT,
});

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// Redis client for session caching
const redisClient = redis.createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));

// Routes
const usersRoutes = require('./src/routes/users');
const coursesRoutes = require('./src/routes/courses');

app.use('/api/users', usersRoutes);
app.use('/api/courses', coursesRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'node-backend' });
});

// Quiz session management
app.post('/api/quiz/session', async (req, res) => {
  const { userId, quizId } = req.body;
  const sessionKey = `quiz:${userId}:${quizId}`;

  try {
    // Store quiz session in Redis with 1 hour expiry
    await redisClient.setEx(sessionKey, 3600, JSON.stringify({
      userId,
      quizId,
      startTime: Date.now(),
      answers: []
    }));

    res.json({ sessionKey, message: 'Quiz session created' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create session' });
  }
});

app.get('/api/quiz/session/:sessionKey', async (req, res) => {
  try {
    const session = await redisClient.get(req.params.sessionKey);
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }
    res.json(JSON.parse(session));
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve session' });
  }
});

// Start server
async function startServer() {
  try {
    await redisClient.connect();
    console.log('Connected to Redis');

    app.listen(PORT, () => {
      console.log(`Node.js API server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
