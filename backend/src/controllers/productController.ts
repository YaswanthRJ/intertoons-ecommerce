import { Request, Response, NextFunction } from 'express';
import * as productService from '../services/productService';

export async function getProducts(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const { category, search, sort, page, limit } = req.query;

    const result = await productService.getProducts({
      category: category as string | undefined,
      search: search as string | undefined,
      sort: sort as string | undefined,
      page: page as string | undefined,
      limit: limit as string | undefined,
    });

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}