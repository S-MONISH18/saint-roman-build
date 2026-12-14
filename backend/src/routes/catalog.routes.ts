import { Router } from 'express';
import {
  getProductById,
  listCoupons,
  listProducts,
} from '../controllers/catalog.controller.js';

const router = Router();

router.get('/products', listProducts);
router.get('/products/:id', getProductById);
router.get('/coupons', listCoupons);

export default router;
