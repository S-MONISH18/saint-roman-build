import { Router } from 'express';
import {
  cancelOrder,
  createOrder,
  listOrders,
} from '../controllers/orders.controller.js';

const router = Router();

router.get('/', listOrders);
router.post('/', createOrder);
router.patch('/:id/cancel', cancelOrder);

export default router;
