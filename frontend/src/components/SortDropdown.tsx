import { SORT_OPTIONS } from '../utils/constants';

interface SortDropdownProps {
  sort: string;
  onSortChange: (sort: string) => void;
}

function SortDropdown({ sort, onSortChange }: SortDropdownProps) {
  function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
    onSortChange(e.target.value);
  }

  return (
    <div className="w-full sm:w-56">
      <label htmlFor="sort-products" className="sr-only">
        Sort products
      </label>
      <select
        id="sort-products"
        value={sort}
        onChange={handleChange}
        aria-label="Sort products"
        className="w-full rounded-lg border border-gray-300 bg-white py-2 px-3 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default SortDropdown;