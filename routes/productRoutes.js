const express = require('express');
const router = express.Router();
const multer = require('multer');
const productController = require('../controllers/productController');

const upload = multer({ dest: 'uploads/' });

router.post('/upload', upload.single('file'), productController.uploadFile);
router.get('/', productController.getProducts);
router.get('/analytics/categories', productController.getCategoryStats);
router.get('/analytics/top-reviewed', productController.getTopReviewed);
router.get('/analytics/discounts', productController.getDiscountStats);
router.get('/analytics/avg-rating', productController.getAvgRatingStats);

module.exports = router;
