const db = require('../config/db');
const { processUpload } = require('../services/uploadService');

// Upload and Process File
exports.uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    const result = await processUpload(req.file.path);
    res.json({ message: 'File processed successfully', ...result });
  } catch (error) {
    console.error('Upload error details:', error);
    res.status(500).json({ error: error.message });
  }
};

// Get Products with Pagination/Filter
exports.getProducts = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', category = '' } = req.query;
    const rating = parseFloat(req.query.rating) || 0;
    const offset = (page - 1) * limit;

    let query = `SELECT * FROM products WHERE 1=1`;
    const params = [];
    let pCount = 1;

    if (search) {
      query += ` AND name ILIKE $${pCount++}`;
      params.push(`%${search}%`);
    }
    if (category) {
      query += ` AND category = $${pCount++}`;
      params.push(category);
    }
    if (rating > 0) {
      query += ` AND rating >= $${pCount++}`;
      params.push(rating);
    }

    const countQuery = query.replace('SELECT *', 'SELECT COUNT(*)');
    const totalResult = await db.query(countQuery, params);
    
    query += ` ORDER BY id DESC LIMIT $${pCount++} OFFSET $${pCount++}`;
    params.push(limit, offset);

    const products = await db.query(query, params);

    res.json({
      data: products.rows,
      total: parseInt(totalResult.rows[0].count),
      page: parseInt(page),
      limit: parseInt(limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Analytics: Products per Category
exports.getCategoryStats = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT category, COUNT(*) as count 
      FROM products 
      GROUP BY category 
      ORDER BY count DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Analytics: Top Reviewed Products
exports.getTopReviewed = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT name, rating_count 
      FROM products 
      ORDER BY rating_count DESC 
      LIMIT 10
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Analytics: Discount Distribution
exports.getDiscountStats = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT 
        CASE 
          WHEN discount_percentage < 10 THEN '0-10%'
          WHEN discount_percentage < 30 THEN '10-30%'
          WHEN discount_percentage < 50 THEN '30-50%'
          ELSE '50%+'
        END as range,
        COUNT(*) as count
      FROM products
      GROUP BY range
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Analytics: Avg Rating per Category
exports.getAvgRatingStats = async (req, res) => {
  try {
    const result = await db.query(`
      SELECT category, AVG(rating) as avg_rating
      FROM products
      GROUP BY category
      ORDER BY avg_rating DESC
    `);
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
