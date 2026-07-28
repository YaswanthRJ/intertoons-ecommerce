import { useEffect, useState } from 'react';
import { fetchCategories } from '../service/productService';

interface UseCategoriesResult {
  categories: string[];
  loading: boolean;
  error: string | null;
}

function useCategories(): UseCategoriesResult {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadCategories() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchCategories();
        if (isMounted) {
          setCategories(data);
        }
      } catch (err) {
        if (isMounted) {
          setError('Failed to load categories.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  return { categories, loading, error };
}

export default useCategories;