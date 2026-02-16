const express = require('express');
const router = express.Router();

const fallbackUsers = [
  { id: 1, name: 'John Doe', role: 'employee' },
  { id: 2, name: 'Jane Smith', role: 'admin' },
];

// GET /api/users
router.get('/', async (req, res) => {
  const pool = req.app.locals.db;

  if (!pool) {
    return res.json(fallbackUsers);
  }

  try {
    const { rows } = await pool.query(
      'SELECT id, name, role FROM users ORDER BY id ASC LIMIT 200'
    );
    res.json(rows);
  } catch (error) {
    res.json(fallbackUsers);
  }
});

// POST /api/users
router.post('/', async (req, res) => {
  const { name, email, role = 'employee' } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: 'name and email are required' });
  }

  const pool = req.app.locals.db;

  if (!pool) {
    return res.status(503).json({ message: 'Database unavailable' });
  }

  try {
    const { rows } = await pool.query(
      `
      INSERT INTO users (name, email, role)
      VALUES ($1, $2, $3)
      RETURNING id, name, role
      `,
      [name, email, role]
    );

    res.status(201).json(rows[0]);
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ message: 'email already exists' });
    }
    res.status(500).json({ message: 'Failed to create user' });
  }
});

module.exports = router;
