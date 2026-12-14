import { Router } from 'express';
import { signIn, signUp, verifyOtp } from '../controllers/auth.controller.js';

const router = Router();

router.post('/signin', signIn);
router.post('/signup', signUp);
router.post('/verify-otp', verifyOtp);

export default router;
