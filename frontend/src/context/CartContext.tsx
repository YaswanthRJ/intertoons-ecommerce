import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
  type ReactNode,
} from 'react';
import type { Product } from '../dtos/productDto';
import CartToastViewport, {
  type ToastItem,
} from '../components/CartToastViewport';
import {
  cartReducer,
  type CartAction,
  type CartItem,
  type CartState,
} from './cartReducer';

interface CartContextValue {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = 'cart';

function loadInitialState(): CartState {
  if (typeof window === 'undefined') {
    return { cartItems: [] };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);

    if (!raw) {
      return { cartItems: [] };
    }

    const parsed = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return { cartItems: [] };
    }

    return { cartItems: parsed as CartItem[] };
  } catch (error) {
    console.error('Failed to load cart from localStorage:', error);
    return { cartItems: [] };
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(
    cartReducer,
    undefined,
    loadInitialState
  );
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state.cartItems)
      );
    } catch (error) {
      console.error('Failed to save cart to localStorage:', error);
    }
  }, [state.cartItems]);

  useEffect(() => {
    function handleStorageChange(event: StorageEvent) {
      if (event.key !== STORAGE_KEY) return;

      try {
        const parsed = event.newValue ? JSON.parse(event.newValue) : [];

        dispatch({
          type: 'HYDRATE',
          payload: Array.isArray(parsed) ? parsed : [],
        } satisfies CartAction);
      } catch (error) {
        console.error('Failed to parse cart from storage event:', error);
      }
    }

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  function showToast(message: string) {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;

    setToasts((currentToasts) => {
      const nextToasts = [...currentToasts, { id, message }];
      return nextToasts.slice(-3);
    });

    window.setTimeout(() => {
      setToasts((currentToasts) =>
        currentToasts.filter((toast) => toast.id !== id)
      );
    }, 3000);
  }

  function addToCart(product: Product) {
    dispatch({ type: 'ADD_TO_CART', payload: product });
    showToast(`${product.name} added to cart`);
  }

  function removeFromCart(id: string) {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { id } });
    showToast('Item removed from cart');
  }

  function updateQuantity(id: string, quantity: number) {
    dispatch({
      type: 'UPDATE_QUANTITY',
      payload: { id, quantity },
    });
    showToast('Cart updated');
  }

  function clearCart() {
    dispatch({ type: 'CLEAR_CART' });
    showToast('Cart cleared');
  }

  const cartTotal = state.cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const cartCount = state.cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const value: CartContextValue = {
    cartItems: state.cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartTotal,
    cartCount,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
      <CartToastViewport
        toasts={toasts}
        onDismiss={(id) =>
          setToasts((currentToasts) =>
            currentToasts.filter((toast) => toast.id !== id)
          )
        }
      />
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}

export type { CartItem };
