import { CartItem } from "./cart-types";

const KEY = "cart";

export const loadCart = (): CartItem[] => {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const saveCart = (items: CartItem[]) => {
  localStorage.setItem(KEY, JSON.stringify(items));
};
