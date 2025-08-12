const express = require('express');
const router = express.Router();
const pool = require('../../db/db');

// GET all students
router.get('/', async (req, res) => {
  const result = await pool.query('SELECT * FROM students');
  res.json(result.rows);
});

// POST new student
router.post('/', async (req, res) => {
  const { name, email, course } = req.body;
  await pool.query(
    'INSERT INTO students (name, email, course) VALUES ($1, $2, $3)',
    [name, email, course]
  );
  res.status(201).json({ message: 'Student added' });
});

module.exports = router;
