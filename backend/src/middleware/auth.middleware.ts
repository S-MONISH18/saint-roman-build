import { NextFunction, Request, Response } from 'express';

export interface AuthenticatedRequest extends Request {
  userId?: string;
}

export function attachUserContext(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction,
) {
  const headerUser = req.header('x-user-id');
  req.userId = headerUser || 'usr-1';
  next();
}
