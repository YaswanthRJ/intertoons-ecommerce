import { useEffect, useState } from 'react';
import { mapProduct, type Product } from '../dtos/productDto';
import { fetchProducts } from '../service/productService';

interface UseProductsParams {
  category?: string;
  sort?: string;
  page?: number;
  limit?: number;
  search?: string;
}

interface UseProductsResult {
  products: Product[];
  loading: boolean;
  error: string | null;
  totalPages: number;
  currentPage: number;
}

function useProducts(params: UseProductsParams): UseProductsResult {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const { category, sort, page, limit, search } = params;

  useEffect(() => {
    let isMounted = true;

    async function loadProducts() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchProducts({ category, sort, page, limit, search });
        if (isMounted) {
          setProducts(data.products.map(mapProduct));
          setTotalPages(data.totalPages);
          setCurrentPage(data.page);
        }
      } catch (err) {
        if (isMounted) {
          setError('Failed to load products.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      isMounted = false;
    };
  }, [category, sort, page, limit, search]);

  return { products, loading, error, totalPages, currentPage };
}

export default useProducts;