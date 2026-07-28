// src/services/categoryService.ts
import { Product } from '../models/Product';

export async function getAllCategories(): Promise<string[]> {
  const categories = await Product.distinct('category');
  return (categories as string[]).sort((a, b) => a.localeCompare(b));
}