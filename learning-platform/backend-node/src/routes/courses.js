const express = require('express');
const router = express.Router();

// Mock data
const courses = [
    { id: 1, title: 'AI Fundamentals', duration: '4 weeks' },
    { id: 2, title: 'IT Compliance 101', duration: '2 weeks' },
];

// GET /api/courses
router.get('/', (req, res) => {
    res.json(courses);
});

// GET /api/courses/:id
router.get('/:id', (req, res) => {
    const course = courses.find(c => c.id === parseInt(req.params.id));
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
});

// POST /api/courses/:id/progress
router.post('/:id/progress', (req, res) => {
    const { progress } = req.body;
    res.json({
        courseId: req.params.id,
        progress,
        status: progress === 100 ? 'completed' : 'in-progress'
    });
});

module.exports = router;
