import { Response } from 'express';
import { store } from '../data/store.js';
import { AuthenticatedRequest } from '../middleware/auth.middleware.js';
import { AppError } from '../middleware/error.middleware.js';

export function getProfile(req: AuthenticatedRequest, res: Response) {
  const user = store.users.find(u => u.id === req.userId) || store.users[0];
  res.json({
    success: true,
    data: {
      user,
      addresses: store.addresses,
      paymentMethods: store.paymentMethods,
    },
  });
}

export function updateProfile(req: AuthenticatedRequest, res: Response) {
  const user = store.users.find(u => u.id === req.userId) || store.users[0];
  if (!user) {
    throw new AppError('User not found', 404);
  }
  Object.assign(user, req.body);
  res.json({
    success: true,
    data: user,
  });
}

export function addAddress(req: AuthenticatedRequest, res: Response) {
  const address = {
    ...req.body,
    id: `addr-${Date.now()}`,
  };
  if (address.isDefault) {
    store.addresses.forEach(a => {
      a.isDefault = false;
    });
  }
  store.addresses.push(address);
  res.status(201).json({
    success: true,
    data: address,
  });
}
