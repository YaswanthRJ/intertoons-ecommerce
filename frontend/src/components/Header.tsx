import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import SearchBar from './SearchBar';

interface HeaderProps {
  onSearch: (value: string) => void;
}

function Header({ onSearch }: HeaderProps) {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-10 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          aria-label="Go to the home page"
          className="shrink-0 text-xl font-bold tracking-tight text-indigo-600 transition-colors hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          ShopDemo
        </Link>

        <div className="hidden max-w-xl flex-1 md:block">
          <SearchBar onSearch={onSearch} />
        </div>

        <nav aria-label="Primary" className="flex shrink-0 items-center gap-6">
          <Link
            to="/"
            aria-label="Go to the home page"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Home
          </Link>

          <Link
            to="/cart"
            aria-label={`View cart${cartCount > 0 ? `, ${cartCount} item${cartCount === 1 ? '' : 's'}` : ''}`}
            className="relative flex items-center gap-1.5 text-sm font-medium text-gray-700 transition-colors hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-xs font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>

      <div className="border-t border-gray-100 px-4 py-3 md:hidden">
        <SearchBar onSearch={onSearch} />
      </div>
    </header>
  );
}

export default Header;