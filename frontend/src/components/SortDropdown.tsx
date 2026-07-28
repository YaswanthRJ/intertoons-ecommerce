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
    <select
      value={sort}
      onChange={handleChange}
      className="w-full sm:w-56 rounded-lg border border-gray-300 bg-white py-2 px-3 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
    >
      {SORT_OPTIONS.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

export default SortDropdown;