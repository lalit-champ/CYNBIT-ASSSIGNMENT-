const pool = require('../db/index');

// Get all students
const getStudents = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM chatras');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add a new student
const addStudent = async (req, res) => {
  const { name, email, course } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO chatras (name, email, course) VALUES ($1, $2, $3) RETURNING *',
      [name, email, course]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getStudents, addStudent };
