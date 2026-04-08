import { useCartStore } from "@/store/cartStore";
import type { CartItem } from "@/types";

export function useCart() {
  const items = useCartStore((s) => s.items);
  const totalItems = useCartStore((s) => s.totalItems);
  const totalPrice = useCartStore((s) => s.totalPrice);

  return {
    items,
    totalItems: totalItems(),
    totalPrice: totalPrice(),
  };
}

export function useCartMutations() {
  const addItem = useCartStore((s) => s.addItem);
  const removeItem = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const clearCart = useCartStore((s) => s.clearCart);

  return { addItem, removeItem, updateQuantity, clearCart };
}

export function useAddToCart() {
  const { addItem } = useCartMutations();

  return (item: CartItem) => {
    addItem(item);
  };
}
