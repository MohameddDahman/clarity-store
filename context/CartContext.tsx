"use client";

import { createContext, useState } from "react";

type CartItem = {
  subtitle: string;
  _id: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
};

type CartContextType = {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  cartCount: number;
  totalPrice: number;
};

export const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  function addToCart(item: CartItem) {
    setCart((prev) => {
      const existing = prev.find((i) => i._id === item._id);
      if (existing) {
        return prev.map((i) =>
          i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }

  function removeFromCart(id: string) {
    setCart((prev) => prev.filter((i) => i._id !== id));
  }
function increaseQuantity(id: string){
  setCart(prev => prev.map(i => i._id === id ? {...i, quantity: i.quantity + 1} : i))
}
function decreaseQuantity(id: string){
  setCart(prev => prev.map(i => i._id === id ? {...i, quantity: i.quantity - 1}: i).filter(i => i.quantity > 0))
}
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart,decreaseQuantity, increaseQuantity, cartCount, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}
