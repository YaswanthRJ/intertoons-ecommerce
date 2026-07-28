import { useState } from 'react';
import useDebounce from '../hooks/useDebounce';
import useCategories from '../hooks/useCategories';
import useProducts from '../hooks/useProducts';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import SortDropdown from '../components/SortDropdown';
import ProductList from '../components/ProductList';
import Pagination from '../components/Pagination';

function HomePage() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [sort, setSort] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const debouncedSearch = useDebounce(searchTerm, 300);
  useCategories();

  const { products, loading, error, totalPages } = useProducts({
    category: selectedCategory,
    sort,
    page: currentPage,
    limit: 8,
    search: debouncedSearch,
  });

  function handleSearch(value: string) {
    setSearchTerm(value);
    setCurrentPage(1);
  }

  function handleCategoryChange(category: string) {
    setSelectedCategory(category);
    setCurrentPage(1);
  }

  function handleSortChange(value: string) {
    setSort(value);
    setCurrentPage(1);
  }

  function handlePageChange(page: number) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">Products</h1>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar onSearch={handleSearch} />
        <div className="flex flex-col gap-3 sm:flex-row">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
          <SortDropdown sort={sort} onSortChange={handleSortChange} />
        </div>
      </div>

      <ProductList
        products={products}
        loading={loading}
        error={error}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}

export default HomePage;