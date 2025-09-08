import express from 'express';
import { getOrders, placeOrder, updateOrderStatus } from '../controllers/orderController';
import { requireRole } from '../middleware/roleMiddleware';
import { authenticateJWT } from '../middleware/authMiddleware';

const router = express.Router();

router.get('/', getOrders);
router.post('/', placeOrder);
router.patch('/:id/status', updateOrderStatus);
// Admin and waiter can view all orders
router.get('/', authenticateJWT, requireRole(['admin', 'waiter', 'chef']), getOrders);
// Customer and waiter can place orders
router.post('/', authenticateJWT, requireRole(['customer', 'waiter']), placeOrder);
// Chef can update order status
router.patch('/:id/status', authenticateJWT, requireRole(['chef']), updateOrderStatus);

export default router;
