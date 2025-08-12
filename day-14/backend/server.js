const express = require('express');
const session = require('express-session');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/students');

const app = express();

// Frontend ko backend se connect karne ke liye CORS
app.use(cors({
  origin: ['http://localhost:5500','http://127.0.0.1:5500'], // frontend ka URL (Live Server)
  credentials: true
}));

// JSON data ko samajhne ke liye
app.use(express.json());

// Session use karne ke liye
app.use(session({
  secret: 'secret123',
  resave: false,
  saveUninitialized: false
}));

// Routes
app.use('/api', authRoutes);     // Register + Login
app.use('/api', studentRoutes);  // Student list

// Server run karna
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
