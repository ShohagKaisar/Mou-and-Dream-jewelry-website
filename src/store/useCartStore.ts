import { create } from 'zustand';
import type { CartItem, Product, ProductVariant } from '@/lib/types';

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number, variant?: ProductVariant) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  totalPrice: () => number;
  totalItems: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isOpen: false,

  addItem: (product, quantity = 1, variant) => {
    const { items } = get();
    const existingIndex = items.findIndex(
      (item) => item.product.id === product.id && item.selectedVariant?.id === variant?.id
    );

    if (existingIndex > -1) {
      const newItems = [...items];
      newItems[existingIndex] = {
        ...newItems[existingIndex],
        quantity: newItems[existingIndex].quantity + quantity,
      };
      set({ items: newItems, isOpen: true });
    } else {
      set({
        items: [...items, { id: `${product.id}-${variant?.id ?? 'default'}`, product, quantity, selectedVariant: variant }],
        isOpen: true,
      });
    }
  },

  removeItem: (productId) =>
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      items:
        quantity <= 0
          ? state.items.filter((item) => item.product.id !== productId)
          : state.items.map((item) =>
              item.product.id === productId ? { ...item, quantity } : item
            ),
    })),

  clearCart: () => set({ items: [] }),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),

  totalPrice: () => {
    const { items } = get();
    return items.reduce((sum, item) => {
      const price = item.product.isFlashSale && item.product.flashSalePrice
        ? item.product.flashSalePrice
        : item.product.price;
      return sum + price * item.quantity;
    }, 0);
  },

  totalItems: () => {
    const { items } = get();
    return items.reduce((sum, item) => sum + item.quantity, 0);
  },
}));
