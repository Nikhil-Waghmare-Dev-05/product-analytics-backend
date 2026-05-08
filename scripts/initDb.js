const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: 'postgres', // Connect to default db first
  password: process.env.DB_PASSWORD || 'postgres',
  port: process.env.DB_PORT || 5432,
});

async function init() {
  const dbName = process.env.DB_NAME || 'product_analytics';
  
  try {
    // Check if database exists
    const res = await pool.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [dbName]);
    if (res.rowCount === 0) {
      console.log(`Creating database ${dbName}...`);
      await pool.query(`CREATE DATABASE ${dbName}`);
    } else {
      console.log(`Database ${dbName} already exists.`);
    }
    await pool.end();

    // Now connect to the actual database and run schema
    const newPool = new Pool({
      user: process.env.DB_USER || 'postgres',
      host: process.env.DB_HOST || 'localhost',
      database: dbName,
      password: process.env.DB_PASSWORD || 'postgres',
      port: process.env.DB_PORT || 5432,
    });

    console.log('Applying schema...');
    const schema = fs.readFileSync(path.join(__dirname, '../schema.sql'), 'utf8');
    await newPool.query(schema);
    console.log('Schema applied successfully.');
    await newPool.end();
  } catch (err) {
    console.error('Error initializing database:', err);
    process.exit(1);
  }
}

init();
