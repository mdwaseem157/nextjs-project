const express = require('express');
const router = express.Router();

function parseUserId(rawUserId) {
  if (rawUserId == null) {
    return null;
  }
  const parsed = Number.parseInt(String(rawUserId), 10);
  if (Number.isNaN(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

async function countActiveQuizSessions(redisClient) {
  if (!redisClient?.isOpen) {
    return 0;
  }

  let cursor = '0';
  let count = 0;

  do {
    const scanResult = await redisClient.scan(cursor, {
      MATCH: 'quiz:*',
      COUNT: 100,
    });
    cursor = String(scanResult.cursor);
    count += scanResult.keys.length;
  } while (cursor !== '0');

  return count;
}

router.get('/overview', async (req, res) => {
  const pool = req.app.locals.db;
  const redisClient = req.app.locals.redis;
  const userId = parseUserId(req.query.userId);

  if (!pool) {
    return res.json({
      users: 2,
      courses: 2,
      lessons: 6,
      completionRate: 40,
      quizAttempts: 0,
      averageQuizScore: 0,
      latestQuizScore: null,
      quizTrend: [],
      knowledgeBaseItems: 0,
      activeQuizSessions: 0,
      recentCourses: [
        { id: 1, title: 'AI Fundamentals', lessons: 4, completed: 2 },
        { id: 2, title: 'IT Compliance 101', lessons: 2, completed: 1 },
      ],
    });
  }

  try {
    const progressQuery = userId
      ? pool.query(
        `
        SELECT
          COUNT(*)::int AS total,
          COUNT(*) FILTER (WHERE completed = true)::int AS completed
        FROM user_progress
        WHERE user_id = $1
        `,
        [userId]
      )
      : pool.query(
        `
        SELECT
          COUNT(*)::int AS total,
          COUNT(*) FILTER (WHERE completed = true)::int AS completed
        FROM user_progress
        `
      );

    const recentCoursesQuery = userId
      ? pool.query(
        `
        SELECT
          c.id,
          c.title,
          COUNT(l.id)::int AS lessons,
          COALESCE(SUM(CASE WHEN up.completed THEN 1 ELSE 0 END), 0)::int AS completed
        FROM courses c
        LEFT JOIN lessons l ON l.course_id = c.id
        LEFT JOIN user_progress up ON up.lesson_id = l.id AND up.user_id = $1
        GROUP BY c.id, c.title, c.created_at
        ORDER BY c.created_at DESC
        LIMIT 4
        `,
        [userId]
      )
      : pool.query(
        `
        SELECT
          c.id,
          c.title,
          COUNT(l.id)::int AS lessons,
          COALESCE(SUM(CASE WHEN up.completed THEN 1 ELSE 0 END), 0)::int AS completed
        FROM courses c
        LEFT JOIN lessons l ON l.course_id = c.id
        LEFT JOIN user_progress up ON up.lesson_id = l.id
        GROUP BY c.id, c.title, c.created_at
        ORDER BY c.created_at DESC
        LIMIT 4
        `
      );

    let quizAnalyticsQuery = Promise.resolve({ rows: [{ attempts: 0, average_score: 0, latest_score: null }] });
    let quizTrendQuery = Promise.resolve({ rows: [] });
    if (userId) {
      const quizAttemptsTable = await pool.query("SELECT to_regclass('public.quiz_attempts') AS name");
      if (quizAttemptsTable.rows[0].name) {
        quizAnalyticsQuery = pool.query(
          `
          SELECT
            COUNT(*) FILTER (WHERE status = 'completed')::int AS attempts,
            COALESCE(ROUND(AVG(score) FILTER (WHERE status = 'completed')), 0)::int AS average_score,
            (
              SELECT score
              FROM quiz_attempts
              WHERE user_id = $1 AND status = 'completed'
              ORDER BY updated_at DESC, id DESC
              LIMIT 1
            )::int AS latest_score
          FROM quiz_attempts
          WHERE user_id = $1
          `,
          [userId]
        );
        quizTrendQuery = pool.query(
          `
          SELECT id, topic, score, updated_at
          FROM quiz_attempts
          WHERE user_id = $1 AND status = 'completed'
          ORDER BY updated_at DESC, id DESC
          LIMIT 5
          `,
          [userId]
        );
      }
    }

    const [
      usersResult,
      coursesResult,
      lessonsResult,
      progressResult,
      knowledgeBaseResult,
      recentCoursesResult,
      quizAnalyticsResult,
      quizTrendResult,
      activeQuizSessions,
    ] = await Promise.all([
      pool.query('SELECT COUNT(*)::int AS count FROM users'),
      pool.query('SELECT COUNT(*)::int AS count FROM courses'),
      pool.query('SELECT COUNT(*)::int AS count FROM lessons'),
      progressQuery,
      pool.query('SELECT COUNT(*)::int AS count FROM knowledge_base'),
      recentCoursesQuery,
      quizAnalyticsQuery,
      quizTrendQuery,
      countActiveQuizSessions(redisClient),
    ]);

    const progressTotal = progressResult.rows[0].total;
    const progressCompleted = progressResult.rows[0].completed;
    const completionRate = progressTotal > 0
      ? Math.round((progressCompleted / progressTotal) * 100)
      : 0;

    const quizTrend = [...quizTrendResult.rows]
      .reverse()
      .map((row) => ({
        attemptId: row.id,
        topic: row.topic,
        score: row.score,
        updatedAt: row.updated_at,
      }));

    res.json({
      users: usersResult.rows[0].count,
      courses: coursesResult.rows[0].count,
      lessons: lessonsResult.rows[0].count,
      completionRate,
      quizAttempts: quizAnalyticsResult.rows[0].attempts,
      averageQuizScore: quizAnalyticsResult.rows[0].average_score,
      latestQuizScore: quizAnalyticsResult.rows[0].latest_score,
      quizTrend,
      knowledgeBaseItems: knowledgeBaseResult.rows[0].count,
      activeQuizSessions,
      recentCourses: recentCoursesResult.rows,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch analytics overview' });
  }
});

module.exports = router;
