import { Request, Response } from 'express';
import { store } from '../data/store.js';
import { AppError } from '../middleware/error.middleware.js';

export function signIn(req: Request, res: Response) {
  const { email, phone } = req.body as { email?: string; phone?: string };
  if (!email && !phone) {
    throw new AppError('Email or phone is required', 400);
  }
  const user =
    store.users.find(
      u => (email && u.email === email) || (phone && u.phone === phone),
    ) || store.users[0];

  res.json({
    success: true,
    data: {
      token: `sr-demo-token-${user.id}`,
      user,
    },
  });
}

export function signUp(req: Request, res: Response) {
  const { name, email, phone } = req.body as {
    name?: string;
    email?: string;
    phone?: string;
  };
  if (!name || !email) {
    throw new AppError('Name and email are required', 400);
  }

  const newUser = {
    id: `usr-${Date.now()}`,
    name,
    email,
    phone: phone || '',
    dob: '',
    gender: 'PREFER NOT TO SAY' as const,
    preferredSilhouette: 'Regular',
    secondaryPhone: '',
    tier: 'ATELIER MEMBER',
  };
  store.users.push(newUser);

  res.status(201).json({
    success: true,
    data: {
      token: `sr-demo-token-${newUser.id}`,
      user: newUser,
    },
  });
}

export function verifyOtp(req: Request, res: Response) {
  const { otp } = req.body as { otp?: string };
  if (!otp || otp.length < 4) {
    throw new AppError('Valid OTP code is required', 400);
  }
  res.json({
    success: true,
    message: 'OTP verified',
  });
}
