import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { CartItem, CartSummary } from '../types/cart';
import { Product, PackOption } from '../types/product';
import { cartService } from '../services/cartService';

interface CartContextType {
  items: CartItem[];
  summary: CartSummary;
  itemCount: number;
  isLoading: boolean;
  addToCart: (product: Product, quantity?: number, pack?: PackOption) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  getItemQuantity: (productId: string, packId?: string) => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load persisted cart on startup
  useEffect(() => {
    const loadCart = async () => {
      try {
        const stored = await cartService.getStoredCart();
        setItems(stored);
      } catch (e) {
        console.warn('[CartProvider] Failed to load cart', e);
      } finally {
        setIsLoading(false);
      }
    };
    loadCart();
  }, []);

  // Save on state change
  const syncAndSetItems = (newItems: CartItem[]) => {
    setItems(newItems);
    cartService.persistCart(newItems);
  };

  const addToCart = (product: Product, quantity: number = 1, pack?: PackOption) => {
    const itemId = cartService.createCartItemId(product.id, pack?.id);
    const existingIndex = items.findIndex((i) => i.id === itemId);

    if (existingIndex > -1) {
      const updated = [...items];
      const newQty = updated[existingIndex].quantity + quantity;
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity: newQty,
        itemTotal: updated[existingIndex].unitPrice * newQty,
      };
      syncAndSetItems(updated);
    } else {
      const newItem = cartService.buildCartItem(product, quantity, pack);
      syncAndSetItems([...items, newItem]);
    }
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    const updated = items.map((item) => {
      if (item.id === itemId) {
        return {
          ...item,
          quantity,
          itemTotal: item.unitPrice * quantity,
        };
      }
      return item;
    });
    syncAndSetItems(updated);
  };

  const removeFromCart = (itemId: string) => {
    const updated = items.filter((item) => item.id !== itemId);
    syncAndSetItems(updated);
  };

  const clearCart = () => {
    syncAndSetItems([]);
  };

  const getItemQuantity = (productId: string, packId?: string): number => {
    const itemId = cartService.createCartItemId(productId, packId);
    const item = items.find((i) => i.id === itemId);
    return item ? item.quantity : 0;
  };

  const summary = cartService.calculateSummary(items);
  const itemCount = summary.itemCount;

  return (
    <CartContext.Provider
      value={{
        items,
        summary,
        itemCount,
        isLoading,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        getItemQuantity,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
