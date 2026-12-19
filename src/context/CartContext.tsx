import React, { createContext, useContext, useMemo, useState } from 'react';
import type { CartItem } from '../types/cart';
import type { Product } from '../types/product';

type CartContextValue = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  decrementQuantity: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  getProductCount: (productId: string) => number;
  totalItems: number;
  totalAmount: number;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  function addToCart(product: Product) {
    setCartItems((current) => {
      const existing = current.find((item) => item.product.id === product.id);
      if (existing) {
        return current.map((item) =>
          item.product.id === product.id ? { ...item, count: item.count + 1 } : item,
        );
      }
      return [...current, { product, count: 1 }];
    });
  }

  function decrementQuantity(productId: string) {
    setCartItems((current) => {
      const existing = current.find((item) => item.product.id === productId);
      if (!existing) return current;
      if (existing.count <= 1) return current.filter((item) => item.product.id !== productId);
      return current.map((item) =>
        item.product.id === productId ? { ...item, count: item.count - 1 } : item,
      );
    });
  }

  function removeFromCart(productId: string) {
    setCartItems((current) => current.filter((item) => item.product.id !== productId));
  }

  function clearCart() {
    setCartItems([]);
  }

  function getProductCount(productId: string) {
    return cartItems.find((item) => item.product.id === productId)?.count ?? 0;
  }

  const value = useMemo(() => {
    const totalItems = cartItems.reduce((sum, item) => sum + item.count, 0);
    const totalAmount = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.count,
      0,
    );
    return {
      cartItems,
      addToCart,
      decrementQuantity,
      removeFromCart,
      clearCart,
      getProductCount,
      totalItems,
      totalAmount,
    };
  }, [cartItems]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}
