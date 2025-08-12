const pool = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const register = async (req, res) => {
  const { name, email, password, role = 'user' } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  const result = await pool.query(
    'INSERT INTO table22 (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, email, hashedPassword, role]
  );
  res.json({ user: result.rows[0] });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = (await pool.query('SELECT * FROM table22 WHERE email = $1', [email])).rows[0];
  if (!user) return res.status(400).json({ msg: 'User not found' });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(401).json({ msg: 'Wrong password' });

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET);
  res.json({ token, user: { name: user.name, role: user.role } });
};

const getAllUsers = async (req, res) => {
  const users = await pool.query('SELECT id, name, email, role FROM table22');
  res.json(users.rows);
};

const getProfile = async (req, res) => {
  const userId = req.user.id;
  const user = await pool.query('SELECT id, name, email, role FROM table22 WHERE id = $1', [userId]);
  res.json(user.rows[0]);
};

module.exports = { register, login, getAllUsers, getProfile };
