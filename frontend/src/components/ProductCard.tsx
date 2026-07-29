import type { Product } from '../dtos/productDto';
import { useCart } from '../context/CartContext';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const { addToCart, removeFromCart, cartItems, updateQuantity } = useCart();

  const cartItem = cartItems.find((item) => item.id === product.id);
  const isInCart = !!cartItem;

  function handleImageError(e: React.SyntheticEvent<HTMLImageElement>) {
    e.currentTarget.src = '/image_error.png';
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

        <div className="mt-auto pt-2">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>

            {/* Desktop controls */}
            <div className="hidden sm:block">
              {!isInCart ? (
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  aria-label={`Add ${product.name} to cart`}
                  title="Add to cart"
                  className="flex h-8 w-20 items-center justify-center rounded-md bg-indigo-600 text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  <ShoppingCart className="h-4 w-4" />
                </button>
              ) : (
                <div className="flex h-8 w-20 items-center overflow-hidden rounded-md border border-gray-300">
                  <button
                    type="button"
                    onClick={() => {
                      if (cartItem.quantity === 1) {
                        removeFromCart(product.id);
                      } else {
                        updateQuantity(product.id, cartItem.quantity - 1);
                      }
                    }}
                    aria-label="Decrease quantity"
                    className="flex h-full w-6 items-center justify-center hover:bg-gray-100"
                  >
                    −
                  </button>

                  <span className="flex-1 text-center text-sm font-medium">
                    {cartItem.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      updateQuantity(product.id, cartItem.quantity + 1)
                    }
                    aria-label="Increase quantity"
                    className="flex h-full w-6 items-center justify-center hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Mobile controls */}
          <div className="mt-3 sm:hidden">
            {!isInCart ? (
              <button
                type="button"
                onClick={() => addToCart(product)}
                aria-label={`Add ${product.name} to cart`}
                title="Add to cart"
                className="flex h-9 w-full items-center justify-center rounded-md bg-indigo-600 text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </button>
            ) : (
              <div className="flex h-9 w-full items-center overflow-hidden rounded-md border border-gray-300">
                <button
                  type="button"
                  onClick={() => {
                    if (cartItem.quantity === 1) {
                      removeFromCart(product.id);
                    } else {
                      updateQuantity(product.id, cartItem.quantity - 1);
                    }
                  }}
                  aria-label="Decrease quantity"
                  className="flex h-full w-12 items-center justify-center hover:bg-gray-100"
                >
                  −
                </button>

                <span className="flex-1 text-center font-medium">
                  {cartItem.quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    updateQuantity(product.id, cartItem.quantity + 1)
                  }
                  aria-label="Increase quantity"
                  className="flex h-full w-12 items-center justify-center hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;