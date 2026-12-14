import { Request, Response } from 'express';
import { store } from '../data/store.js';
import { AppError } from '../middleware/error.middleware.js';

export function listProducts(req: Request, res: Response) {
  const { department, category, search, isNew, isOffer } = req.query as {
    department?: string;
    category?: string;
    search?: string;
    isNew?: string;
    isOffer?: string;
  };

  let results = [...store.products];

  if (department) {
    results = results.filter(p => p.department === department);
  }
  if (category) {
    results = results.filter(p => p.category === category);
  }
  if (isNew === 'true') {
    results = results.filter(p => p.isNew);
  }
  if (isOffer === 'true') {
    results = results.filter(p => p.isOffer);
  }
  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q),
    );
  }

  res.json({
    success: true,
    count: results.length,
    data: results,
  });
}

export function getProductById(req: Request, res: Response) {
  const product = store.products.find(p => p.id === req.params.id);
  if (!product) {
    throw new AppError('Product not found', 404);
  }
  res.json({
    success: true,
    data: product,
  });
}

export function listCoupons(_req: Request, res: Response) {
  res.json({
    success: true,
    data: store.coupons,
  });
}
