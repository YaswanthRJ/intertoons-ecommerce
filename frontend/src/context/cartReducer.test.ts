import { describe, it, expect } from 'vitest';
import { cartReducer, type CartState, type CartItem } from './cartReducer';
import type { Product } from '../dtos/productDto';

const makeProduct = (overrides: Partial<Product> = {}): Product =>
  ({
    id: '1',
    name: 'Test Product',
    price: 9.99,
    ...overrides,
  } as Product);

const emptyState: CartState = { cartItems: [] };

describe('cartReducer', () => {
  describe('ADD_TO_CART', () => {
    it('adds a new product with quantity 1', () => {
      const product = makeProduct();
      const result = cartReducer(emptyState, {
        type: 'ADD_TO_CART',
        payload: product,
      });

      expect(result.cartItems).toHaveLength(1);
      expect(result.cartItems[0]).toEqual({ ...product, quantity: 1 });
    });

    it('increments quantity when the product already exists', () => {
      const product = makeProduct();
      const state: CartState = {
        cartItems: [{ ...product, quantity: 1 }],
      };

      const result = cartReducer(state, {
        type: 'ADD_TO_CART',
        payload: product,
      });

      expect(result.cartItems).toHaveLength(1);
      expect(result.cartItems[0].quantity).toBe(2);
    });

    it('does not mutate the previous state', () => {
      const product = makeProduct();
      const result = cartReducer(emptyState, {
        type: 'ADD_TO_CART',
        payload: product,
      });

      expect(result).not.toBe(emptyState);
      expect(emptyState.cartItems).toHaveLength(0);
    });

    it('only increments the matching item when multiple items are in the cart', () => {
      const productA = makeProduct({ id: '1' });
      const productB = makeProduct({ id: '2' });
      const state: CartState = {
        cartItems: [
          { ...productA, quantity: 1 },
          { ...productB, quantity: 3 },
        ],
      };

      const result = cartReducer(state, {
        type: 'ADD_TO_CART',
        payload: productA,
      });

      expect(result.cartItems.find((i) => i.id === '1')?.quantity).toBe(2);
      expect(result.cartItems.find((i) => i.id === '2')?.quantity).toBe(3);
    });
  });

  describe('REMOVE_FROM_CART', () => {
    it('removes the item matching the given id', () => {
      const state: CartState = {
        cartItems: [
          { ...makeProduct({ id: '1' }), quantity: 1 },
          { ...makeProduct({ id: '2' }), quantity: 2 },
        ],
      };

      const result = cartReducer(state, {
        type: 'REMOVE_FROM_CART',
        payload: { id: '1' },
      });

      expect(result.cartItems).toHaveLength(1);
      expect(result.cartItems[0].id).toBe('2');
    });

    it('is a no-op if the id is not found', () => {
      const state: CartState = {
        cartItems: [{ ...makeProduct({ id: '1' }), quantity: 1 }],
      };

      const result = cartReducer(state, {
        type: 'REMOVE_FROM_CART',
        payload: { id: 'nonexistent' },
      });

      expect(result.cartItems).toHaveLength(1);
    });
  });

  describe('UPDATE_QUANTITY', () => {
    it('updates the quantity of the matching item', () => {
      const state: CartState = {
        cartItems: [{ ...makeProduct({ id: '1' }), quantity: 1 }],
      };

      const result = cartReducer(state, {
        type: 'UPDATE_QUANTITY',
        payload: { id: '1', quantity: 5 },
      });

      expect(result.cartItems[0].quantity).toBe(5);
    });

    it('clamps quantity to a minimum of 1', () => {
      const state: CartState = {
        cartItems: [{ ...makeProduct({ id: '1' }), quantity: 3 }],
      };

      const result = cartReducer(state, {
        type: 'UPDATE_QUANTITY',
        payload: { id: '1', quantity: 0 },
      });

      expect(result.cartItems[0].quantity).toBe(1);
    });

    it('clamps negative quantities to 1', () => {
      const state: CartState = {
        cartItems: [{ ...makeProduct({ id: '1' }), quantity: 3 }],
      };

      const result = cartReducer(state, {
        type: 'UPDATE_QUANTITY',
        payload: { id: '1', quantity: -5 },
      });

      expect(result.cartItems[0].quantity).toBe(1);
    });

    it('leaves other items untouched', () => {
      const state: CartState = {
        cartItems: [
          { ...makeProduct({ id: '1' }), quantity: 1 },
          { ...makeProduct({ id: '2' }), quantity: 2 },
        ],
      };

      const result = cartReducer(state, {
        type: 'UPDATE_QUANTITY',
        payload: { id: '1', quantity: 9 },
      });

      expect(result.cartItems.find((i) => i.id === '2')?.quantity).toBe(2);
    });
  });

  describe('CLEAR_CART', () => {
    it('empties the cart', () => {
      const state: CartState = {
        cartItems: [
          { ...makeProduct({ id: '1' }), quantity: 1 },
          { ...makeProduct({ id: '2' }), quantity: 2 },
        ],
      };

      const result = cartReducer(state, { type: 'CLEAR_CART' });

      expect(result.cartItems).toEqual([]);
    });
  });

  describe('HYDRATE', () => {
    it('replaces cartItems with the payload', () => {
      const payload: CartItem[] = [
        { ...makeProduct({ id: '1' }), quantity: 2 },
      ];

      const result = cartReducer(emptyState, {
        type: 'HYDRATE',
        payload,
      });

      expect(result.cartItems).toEqual(payload);
    });

    it('overwrites existing cart items entirely', () => {
      const state: CartState = {
        cartItems: [{ ...makeProduct({ id: '99' }), quantity: 1 }],
      };
      const payload: CartItem[] = [
        { ...makeProduct({ id: '1' }), quantity: 2 },
      ];

      const result = cartReducer(state, { type: 'HYDRATE', payload });

      expect(result.cartItems).toEqual(payload);
      expect(result.cartItems.find((i) => i.id === '99')).toBeUndefined();
    });
  });

  describe('unknown action', () => {
    it('returns the existing state unchanged', () => {
      // @ts-expect-error testing an invalid/unhandled action type
      const result = cartReducer(emptyState, { type: 'NOOP' });
      expect(result).toBe(emptyState);
    });
  });
});
