import type { CartItem } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface LastOrder {
  items: CartItem[];
  total: number;
}

interface CartStore {
  items: CartItem[];
  lastOrder: LastOrder | null;
  addItem: (item: CartItem) => void;
  removeItem: (shoeId: string, size: number) => void;
  updateQuantity: (shoeId: string, size: number, quantity: number) => void;
  saveLastOrder: (order: LastOrder) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      lastOrder: null,

      addItem: (item) => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.shoeId === item.shoeId && i.size === item.size,
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.shoeId === item.shoeId && i.size === item.size
                  ? { ...i, quantity: i.quantity + item.quantity }
                  : i,
              ),
            };
          }
          return { items: [...state.items, item] };
        });
      },

      removeItem: (shoeId, size) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.shoeId === shoeId && i.size === size),
          ),
        }));
      },

      updateQuantity: (shoeId, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(shoeId, size);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.shoeId === shoeId && i.size === size ? { ...i, quantity } : i,
          ),
        }));
      },

      saveLastOrder: (order) => set({ lastOrder: order }),

      clearCart: () => set({ items: [] }),

      totalItems: () => get().items.reduce((sum, i) => sum + i.quantity, 0),

      totalPrice: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    }),
    { name: "hhh-cart" },
  ),
);
