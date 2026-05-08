const db = require('../config/db');

async function test() {
  try {
    const res = await db.query('SELECT category, COUNT(*) as count FROM products GROUP BY category');
    console.log('Query successful:', res.rows);

    process.exit(0);
  } catch (err) {
    console.error('Connection failed:', err.message);
    process.exit(1);
  }
}

test();
