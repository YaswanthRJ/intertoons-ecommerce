import { Product, IProduct } from '../models/Product';
import { BadRequestError } from '../utils/httpErrors';

export interface GetProductsParams {
  category?: string;
  search?: string;
  sort?: string;
  page?: string | number;
  limit?: string | number;
}

export interface PaginatedProducts {
  products: IProduct[];
  total: number;
  page: number;
  totalPages: number;
}

const SORT_MAP: Record<string, Record<string, 1 | -1>> = {
  price_asc: { price: 1 },
  price_desc: { price: -1 },
  name_asc: { name: 1 },
  name_desc: { name: -1 },
};

export async function getProducts(
  params: GetProductsParams,
): Promise<PaginatedProducts> {
  const { category, search, sort } = params;

  const filter: Record<string, unknown> = {};

  if (category) {
    filter.category = category;
  }

  if (search) {
    filter.name = { $regex: search, $options: 'i' };
  }

  let sortObj: Record<string, 1 | -1> = {};

  if (sort !== undefined && sort !== '') {
    if (!SORT_MAP[sort]) {
      throw new BadRequestError('Invalid sort parameter');
    }
    sortObj = SORT_MAP[sort];
  }

  const page = params.page !== undefined ? Number(params.page) : 1;
  const limit = params.limit !== undefined ? Number(params.limit) : 12;

  if (!Number.isInteger(page) || page <= 0) {
    throw new BadRequestError('Page must be a positive integer');
  }

  if (!Number.isInteger(limit) || limit <= 0) {
    throw new BadRequestError('Limit must be a positive integer');
  }

  const skip = (page - 1) * limit;

  const [products, total] = await Promise.all([
    Product.find(filter).sort(sortObj).skip(skip).limit(limit).lean<IProduct[]>(),
    Product.countDocuments(filter),
  ]);

  return {
    products,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}