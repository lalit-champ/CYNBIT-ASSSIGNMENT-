const { Pool } = require('pg');  // PostgreSQL package

// PostgreSQL ka connection setup
const pool = new Pool({
  user: 'postgres',             // apna postgres username
  host: 'localhost',
  database: 'student_Reg',   // apne banaya hua DB name
  password: '123',              // apka postgres password
  port: 5432,
});

module.exports = pool; // ise baaki files me use karenge
