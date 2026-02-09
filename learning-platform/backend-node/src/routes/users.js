const express = require('express');
const router = express.Router();

// Mock data
const users = [
    { id: 1, name: 'John Doe', role: 'employee' },
    { id: 2, name: 'Jane Smith', role: 'admin' },
];

// GET /api/users
router.get('/', (req, res) => {
    res.json(users);
});

// POST /api/users
router.post('/', (req, res) => {
    const newUser = {
        id: users.length + 1,
        ...req.body
    };
    users.push(newUser);
    res.status(201).json(newUser);
});

module.exports = router;
