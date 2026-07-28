export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/400x400?text=No+Image';
const DEFAULT_DESCRIPTION = 'No description available.';

export function mapProduct(apiProduct: any): Product {
  return {
    id: apiProduct._id,
    name: apiProduct.name ?? 'Unnamed Product',
    description: apiProduct.description || DEFAULT_DESCRIPTION,
    price: typeof apiProduct.price === 'number' ? apiProduct.price : 0,
    image: apiProduct.image || PLACEHOLDER_IMAGE,
    category: apiProduct.category ?? 'Uncategorized',
  };
}