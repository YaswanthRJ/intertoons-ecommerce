import type { Product } from '../dtos/productDto';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Trash2 } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const { addToCart, removeFromCart, cartItems } = useCart();

  const isInCart = cartItems.some((item) => item.id === product.id);

  function handleImageError(e: React.SyntheticEvent<HTMLImageElement>) {
    e.currentTarget.src = '/image_error.png';
  }

  function handleCartAction() {
    if (isInCart) {
      removeFromCart(product.id);
    } else {
      addToCart(product);
    }
  }

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="aspect-square w-full overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          onError={handleImageError}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-indigo-500">
          {product.category}
        </span>

        <h3 className="line-clamp-1 text-sm font-semibold text-gray-900">
          {product.name}
        </h3>

        <p className="line-clamp-2 text-sm text-gray-500">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={handleCartAction}
            aria-label={isInCart ? `Remove ${product.name} from cart` : `Add ${product.name} to cart`}
            aria-pressed={isInCart}
            title={isInCart ? 'Remove from cart' : 'Add to cart'}
            className={`rounded-lg p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${isInCart
                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
              }`}
          >
            {isInCart ? (
              <Trash2 className="h-5 w-5" />
            ) : (
              <ShoppingCart className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;