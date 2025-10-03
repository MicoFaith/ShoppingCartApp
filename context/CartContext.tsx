import React, { createContext, useContext, useState, ReactNode } from 'react';

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type SubmittedCart = {
  id: number;
  items: Product[];
  total: number;
  date: string;
};

type CartContextType = {
  submittedCarts: SubmittedCart[];
  addSubmittedCart: (cart: SubmittedCart) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [submittedCarts, setSubmittedCarts] = useState<SubmittedCart[]>([]);

  const addSubmittedCart = (cart: SubmittedCart) => {
    setSubmittedCarts((prev) => [...prev, cart]);
  };

  return (
    <CartContext.Provider value={{ submittedCarts, addSubmittedCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
