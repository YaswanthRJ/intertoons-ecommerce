import { Trash2 } from 'lucide-react';
import { type CartItem as CartItemType } from '../context/CartContext';

interface CartItemProps {
  item: CartItemType;
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
}

function CartItem({
  item,
  onRemove,
  onUpdateQuantity,
}: CartItemProps) {
  function handleImageError(
    e: React.SyntheticEvent<HTMLImageElement>
  ) {
    e.currentTarget.src = '/image_error.png';
  }

  return (
    <div className="border-b border-gray-200 py-4 last:border-b-0">
      <div className="flex gap-3">
        <img
          src={item.image}
          alt={item.name}
          onError={handleImageError}
          className="h-20 w-20 shrink-0 rounded-lg object-cover sm:h-24 sm:w-24"
        />

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-sm font-semibold text-gray-900">
            {item.name}
          </h3>

          <div className="mt-1 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              ${item.price.toFixed(2)} each
            </p>

            <span className="text-base font-semibold text-indigo-600">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div
              className="flex items-center overflow-hidden rounded-md border border-gray-300"
              role="group"
              aria-label={`Quantity for ${item.name}`}
            >
              <button
                type="button"
                onClick={() =>
                  onUpdateQuantity(item.id, item.quantity - 1)
                }
                disabled={item.quantity <= 1}
                aria-label={`Decrease quantity for ${item.name}`}
                className="flex h-8 w-8 items-center justify-center hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                −
              </button>

              <span className="w-10 text-center text-sm font-medium">
                {item.quantity}
              </span>

              <button
                type="button"
                onClick={() =>
                  onUpdateQuantity(item.id, item.quantity + 1)
                }
                aria-label={`Increase quantity for ${item.name}`}
                className="flex h-8 w-8 items-center justify-center hover:bg-gray-100"
              >
                +
              </button>
            </div>

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              aria-label={`Remove ${item.name} from cart`}
              className="rounded-md p-2 text-red-500 transition-colors hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;