"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartItem } from "@/lib/cart-types";
import { loadCart, saveCart } from "@/lib/cart-storage";
import type { Product } from "@/lib/products";

type CartCtx = {
  items: CartItem[];
  totalQty: number;
  totalPrice: number;
  addToCart: (product: Product, qty: number) => void;
  setQty: (id: string, qty: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(loadCart());
  }, []);

  useEffect(() => {
    saveCart(items);
  }, [items]);

  const addToCart = (product: Product, qty: number) => {
    const safeQty = Math.max(1, Math.floor(qty || 1));
    setItems((prev) => {
      const found = prev.find((x) => x.id === product.id);
      if (found) {
        return prev.map((x) =>
          x.id === product.id ? { ...x, quantity: x.quantity + safeQty } : x
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          image: product.image,
          description: product.description,
          price: product.price,
          quantity: safeQty,
        },
      ];
    });
  };

  const setQty = (id: string, qty: number) => {
    const safe = Math.max(1, Math.floor(qty || 1));
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, quantity: safe } : x)));
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  const clearCart = () => setItems([]);

  const totalQty = useMemo(() => items.reduce((s, x) => s + x.quantity, 0), [items]);
  const totalPrice = useMemo(
    () => items.reduce((s, x) => s + x.price * x.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider value={{ items, totalQty, totalPrice, addToCart, setQty, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
