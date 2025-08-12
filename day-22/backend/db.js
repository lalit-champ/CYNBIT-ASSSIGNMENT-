const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'day_22db',
  password: '123',
  port: 5432,
});

module.exports = pool;
