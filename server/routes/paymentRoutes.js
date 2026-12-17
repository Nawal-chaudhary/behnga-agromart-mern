import express from 'express';
import { initiateEsewaPayment, verifyEsewaPayment, initiateKhaltiPayment } from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.post('/esewa/initiate/:orderId', protect, initiateEsewaPayment);
router.post('/esewa/verify', protect, verifyEsewaPayment);
router.post('/khalti/initiate/:orderId', protect, initiateKhaltiPayment);

export default router;