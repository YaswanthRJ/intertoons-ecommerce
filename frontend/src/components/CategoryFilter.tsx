import useCategories from '../hooks/useCategories';

interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  const { categories, loading } = useCategories();

  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    onCategoryChange(e.target.value);
  }

  return (
    <div className="w-full sm:w-48">
      <label htmlFor="category-filter" className="sr-only">
        Filter products by category
      </label>
      <select
        id="category-filter"
        value={selectedCategory}
        onChange={handleChange}
        disabled={loading}
        aria-label="Filter products by category"
        className="w-full rounded-lg border border-gray-300 bg-white py-2 px-3 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:opacity-50"
      >
      <option value="">All Categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CategoryFilter;