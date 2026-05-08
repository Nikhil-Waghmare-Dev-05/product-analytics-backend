const db = require('../config/db');
const { cleanData } = require('../utils/dataCleaner');
const xlsx = require('xlsx');

const processUpload = async (filePath) => {
  const workbook = xlsx.readFile(filePath);
  const sheetName = workbook.SheetNames[0];
  const rawData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

  const client = await db.pool.connect();

  try {
    await client.query('BEGIN');

    for (const row of rawData) {
      const { product, reviews } = cleanData(row);

      if (!product.product_id) continue;

      // Insert/Update Product
      await client.query(`
        INSERT INTO products (product_id, name, category, price, discount_percentage, rating, rating_count)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        ON CONFLICT (product_id) DO UPDATE SET
          name = EXCLUDED.name,
          category = EXCLUDED.category,
          price = EXCLUDED.price,
          discount_percentage = EXCLUDED.discount_percentage,
          rating = EXCLUDED.rating,
          rating_count = EXCLUDED.rating_count
      `, [
        product.product_id,
        product.name,
        product.category,
        product.price,
        product.discount_percentage,
        product.rating,
        product.rating_count
      ]);

      // Insert Reviews
      for (const review of reviews) {
        await client.query(`
          INSERT INTO reviews (product_id, user_name, review_title, review_content)
          VALUES ($1, $2, $3, $4)
        `, [
          review.product_id,
          review.user_name,
          review.review_title,
          review.review_content
        ]);
      }
    }

    await client.query('COMMIT');
    return { success: true, count: rawData.length };
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

module.exports = { processUpload };
