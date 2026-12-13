import { Router } from 'express';
import {
  addAddress,
  getProfile,
  updateProfile,
} from '../controllers/profile.controller.js';

const router = Router();

router.get('/', getProfile);
router.patch('/', updateProfile);
router.post('/addresses', addAddress);

export default router;
