const express = require('express');
const router = express.Router();

const fallbackCourses = [
  { id: 1, title: 'AI Fundamentals', duration: '4 weeks' },
  { id: 2, title: 'IT Compliance 101', duration: '2 weeks' },
];

// GET /api/courses
router.get('/', async (req, res) => {
  const pool = req.app.locals.db;

  if (!pool) {
    return res.json(fallbackCourses);
  }

  try {
    const { rows } = await pool.query(
      `
      SELECT
        c.id,
        c.title,
        c.description,
        CONCAT(COALESCE(COUNT(l.id), 0), ' lessons') AS duration
      FROM courses c
      LEFT JOIN lessons l ON l.course_id = c.id
      GROUP BY c.id, c.title, c.description
      ORDER BY c.id ASC
      `
    );

    res.json(rows);
  } catch (error) {
    res.json(fallbackCourses);
  }
});

// GET /api/courses/:id
router.get('/:id', async (req, res) => {
  const courseId = Number(req.params.id);
  const pool = req.app.locals.db;

  if (!pool) {
    const fallback = fallbackCourses.find((course) => course.id === courseId);
    if (!fallback) {
      return res.status(404).json({ message: 'Course not found' });
    }
    return res.json(fallback);
  }

  try {
    const { rows } = await pool.query(
      'SELECT id, title, description, thumbnail, created_at FROM courses WHERE id = $1',
      [courseId]
    );

    if (!rows[0]) {
      return res.status(404).json({ message: 'Course not found' });
    }

    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch course' });
  }
});

// POST /api/courses/:id/progress
router.post('/:id/progress', async (req, res) => {
  const courseId = Number(req.params.id);
  const { userId = 1, progress = 0 } = req.body;
  const pool = req.app.locals.db;

  if (!pool) {
    return res.json({
      courseId,
      progress,
      status: progress === 100 ? 'completed' : 'in-progress',
    });
  }

  try {
    const lessonsResult = await pool.query(
      'SELECT id FROM lessons WHERE course_id = $1 ORDER BY id ASC',
      [courseId]
    );

    const lessons = lessonsResult.rows;
    if (!lessons.length) {
      return res.status(404).json({ message: 'No lessons found for course' });
    }

    const lessonsToComplete = Math.round((Math.max(0, Math.min(progress, 100)) / 100) * lessons.length);

    for (let index = 0; index < lessons.length; index += 1) {
      const completed = index < lessonsToComplete;
      await pool.query(
        `
        INSERT INTO user_progress (user_id, lesson_id, completed, score)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (user_id, lesson_id)
        DO UPDATE SET completed = EXCLUDED.completed, score = EXCLUDED.score, last_accessed = CURRENT_TIMESTAMP
        `,
        [userId, lessons[index].id, completed, completed ? 100 : 0]
      );
    }

    res.json({
      courseId,
      progress,
      status: progress === 100 ? 'completed' : 'in-progress',
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to update progress' });
  }
});

module.exports = router;
