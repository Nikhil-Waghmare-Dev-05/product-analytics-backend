/**
 * Cleans and transforms the raw Excel data into normalized structures
 */
const cleanData = (row) => {
  // Extract primary category
  const category = row.category ? row.category.split('|')[0].trim() : 'Uncategorized';

  // Extract and clean numeric fields
  const price = parseFloat(String(row.actual_price || row.price).replace(/[^0-9.]/g, '')) || 0;
  const discount_percentage = parseFloat(String(row.discount_percentage).replace(/[^0-9.]/g, '')) || 0;
  const rating = parseFloat(row.rating) || 0;
  const rating_count = parseInt(String(row.rating_count).replace(/[^0-9]/g, '')) || 0;

  const product = {
    product_id: row.product_id,
    name: row.product_name || row.name,
    category,
    price,
    discount_percentage,
    rating,
    rating_count
  };

  // Split reviews
  const userNames = row.user_name ? row.user_name.split(',') : [];
  const reviewTitles = row.review_title ? row.review_title.split(',') : [];
  const reviewContents = row.review_content ? row.review_content.split(',') : [];

  // Handle mismatched lengths safely
  const reviewCount = Math.min(userNames.length, reviewTitles.length, reviewContents.length);
  const reviews = [];

  for (let i = 0; i < reviewCount; i++) {
    reviews.push({
      product_id: row.product_id,
      user_name: userNames[i].trim(),
      review_title: reviewTitles[i].trim(),
      review_content: reviewContents[i].trim()
    });
  }

  return { product, reviews };
};

module.exports = { cleanData };
