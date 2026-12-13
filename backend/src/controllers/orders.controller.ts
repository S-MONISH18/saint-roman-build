import { Request, Response } from 'express';
import { store } from '../data/store.js';
import { AppError } from '../middleware/error.middleware.js';
import { Order } from '../types/index.js';

export function listOrders(_req: Request, res: Response) {
  res.json({
    success: true,
    count: store.orders.length,
    data: store.orders,
  });
}

export function createOrder(req: Request, res: Response) {
  const payload = req.body as Partial<Order>;
  if (!payload.items || payload.items.length === 0) {
    throw new AppError('Order must contain at least one item', 400);
  }

  const order: Order = {
    id: `SR-${Math.floor(100000 + Math.random() * 900000)}`,
    date: new Date().toISOString(),
    status: 'ATELIER DISPATCH PREP',
    items: payload.items,
    subtotal: payload.subtotal ?? 0,
    discount: payload.discount ?? 0,
    promoCode: payload.promoCode,
    deliveryFee: payload.deliveryFee ?? 0,
    gstIncluded: payload.gstIncluded ?? 0,
    total: payload.total ?? 0,
    paymentMethodLabel: payload.paymentMethodLabel || 'HDFC Infinia Metal',
    transactionId: `TXN-${Date.now()}`,
    address: payload.address || store.addresses[0],
    estimatedArrival: '2-3 Business Days',
    courierName: 'Saint Roman Private Valet',
    awb: `SRVALET${Math.floor(10000 + Math.random() * 90000)}`,
  };

  store.orders.unshift(order);
  res.status(201).json({
    success: true,
    data: order,
  });
}

export function cancelOrder(req: Request, res: Response) {
  const order = store.orders.find(o => o.id === req.params.id);
  if (!order) {
    throw new AppError('Order not found', 404);
  }
  const { reason } = req.body as { reason?: string };
  order.status = 'CANCELLED';
  order.cancellationReason = reason || 'Cancelled by client';
  order.refundStage = 1;

  res.json({
    success: true,
    data: order,
  });
}
