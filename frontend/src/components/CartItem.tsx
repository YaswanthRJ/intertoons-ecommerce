import { Trash2 } from 'lucide-react';
import { type CartItem as CartItemType } from '../context/CartContext';


interface CartItemProps {
  item: CartItemType;
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
}

function CartItem({ item, onRemove, onUpdateQuantity }: CartItemProps) {
  function handleImageError(e: React.SyntheticEvent<HTMLImageElement>) {
    e.currentTarget.src = '/image_error.png';
  }

  function handleDecrease() {
    onUpdateQuantity(item.id, item.quantity - 1);
  }

  function handleIncrease() {
    onUpdateQuantity(item.id, item.quantity + 1);
  }

  function handleRemove() {
    onRemove(item.id);
  }

  return (
    <div className="flex items-center gap-4 border-b border-gray-200 py-4">
      <img
        src={item.image}
        alt={item.name}
        onError={handleImageError}
        className="h-20 w-20 rounded-lg object-cover"
      />

      <div className="flex-1">
        <h3 className="text-sm font-semibold text-gray-900">{item.name}</h3>
        <p className="text-sm text-gray-500">${item.price.toFixed(2)}</p>
      </div>

      <div className="flex items-center gap-2" role="group" aria-label={`Quantity for ${item.name}`}>
        <button
          type="button"
          onClick={handleDecrease}
          disabled={item.quantity <= 1}
          aria-label={`Decrease quantity for ${item.name}`}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          −
        </button>
        <span className="w-6 text-center text-sm font-medium text-gray-900" aria-live="polite">
          {item.quantity}
        </span>
        <button
          type="button"
          onClick={handleIncrease}
          aria-label={`Increase quantity for ${item.name}`}
          className="flex h-7 w-7 items-center justify-center rounded-md border border-gray-300 text-gray-600 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
        >
          +
        </button>
      </div>

      <span className="w-20 text-right text-sm font-semibold text-gray-900">
        ${(item.price * item.quantity).toFixed(2)}
      </span>

      <button
        type="button"
        onClick={handleRemove}
        aria-label={`Remove ${item.name} from cart`}
        className="text-sm font-medium text-red-500 hover:text-red-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
      >
        <Trash2 className="h-5 w-5" />
      </button>
    </div>
  );
}

export default CartItem;