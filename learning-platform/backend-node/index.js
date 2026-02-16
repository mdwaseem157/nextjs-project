const express = require('express');
const cors = require('cors');
const redis = require('redis');
const { Pool } = require('pg');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = process.env.PORT || 3001;
const inMemoryQuizSessions = new Map();

function buildPgConfig() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
    };
  }

  return {
    user: process.env.POSTGRES_USER || 'postgres',
    host: process.env.POSTGRES_HOST || 'localhost',
    database: process.env.POSTGRES_DB || 'learning_platform',
    password: process.env.POSTGRES_PASSWORD || 'postgres',
    port: Number(process.env.POSTGRES_PORT || 5433),
  };
}

// Database connection
const pool = new Pool(buildPgConfig());

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());

// Redis client for session caching
const redisClient = redis.createClient({
  url: process.env.REDIS_URL || 'redis://localhost:6379',
  socket: {
    connectTimeout: 1000,
    reconnectStrategy: () => false,
  },
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));

// Inject shared clients
app.locals.db = pool;
app.locals.redis = redisClient;

// Routes
const usersRoutes = require('./src/routes/users');
const coursesRoutes = require('./src/routes/courses');
const analyticsRoutes = require('./src/routes/analytics');
const resourcesRoutes = require('./src/routes/resources');

app.use('/api/users', usersRoutes);
app.use('/api/courses', coursesRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/resources', resourcesRoutes);

// Health check
app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'healthy', service: 'node-backend', database: 'connected' });
  } catch (error) {
    res.status(503).json({ status: 'degraded', service: 'node-backend', database: 'disconnected' });
  }
});

// Quiz session management
app.post('/api/quiz/session', async (req, res) => {
  const { userId, quizId } = req.body;
  const sessionKey = `quiz:${userId}:${quizId}`;
  const sessionPayload = {
    userId,
    quizId,
    startTime: Date.now(),
    answers: [],
  };

  try {
    if (redisClient.isOpen) {
      await redisClient.setEx(sessionKey, 3600, JSON.stringify(sessionPayload));
    } else {
      inMemoryQuizSessions.set(sessionKey, sessionPayload);
    }

    res.json({ sessionKey, message: 'Quiz session created' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create session' });
  }
});

app.get('/api/quiz/session/:sessionKey', async (req, res) => {
  try {
    if (redisClient.isOpen) {
      const session = await redisClient.get(req.params.sessionKey);
      if (!session) {
        return res.status(404).json({ error: 'Session not found' });
      }
      return res.json(JSON.parse(session));
    }

    const fallbackSession = inMemoryQuizSessions.get(req.params.sessionKey);
    if (!fallbackSession) {
      return res.status(404).json({ error: 'Session not found' });
    }
    res.json(fallbackSession);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve session' });
  }
});

// Start server
async function startServer() {
  try {
    try {
      await redisClient.connect();
      console.log('Connected to Redis');
    } catch (redisError) {
      console.warn('Redis unavailable, starting in degraded mode with in-memory sessions');
      console.warn(redisError?.message || redisError);
    }

    app.listen(PORT, () => {
      console.log(`Node.js API server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
