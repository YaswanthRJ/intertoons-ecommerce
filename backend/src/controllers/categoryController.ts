import { Request, Response, NextFunction } from 'express';
import * as categoryService from '../services/categoryService';

export async function getAllCategories(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const categories = await categoryService.getAllCategories();
    res.status(200).json(categories);
  } catch (err) {
    next(err);
  }
}