import express from 'express';
import { getProducts, createProduct, bulkUpdateDailyPrices } from '../controllers/productController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();
router.get('/', getProducts);
router.post('/', protect, authorizeRoles('admin'), createProduct);
router.patch('/bulk-daily-prices', protect, authorizeRoles('admin'), bulkUpdateDailyPrices);

export default router;