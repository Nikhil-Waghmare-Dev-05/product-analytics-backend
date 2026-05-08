const { Pool } = require('pg');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });


const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'product_analytics',
  password: String(process.env.DB_PASSWORD || 'root'),
  port: process.env.DB_PORT || 5432,
});



module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
};
