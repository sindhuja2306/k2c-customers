import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Order, PaymentMethod } from '../types/order';
import { CartItem, CartSummary } from '../types/cart';
import { Address } from '../types/address';
import { orderService } from '../services/orderService';

interface OrderContextType {
  orders: Order[];
  isLoading: boolean;
  refreshOrders: () => Promise<void>;
  getOrderById: (id: string) => Order | null;
  placeOrder: (params: {
    cartItems: CartItem[];
    summary: CartSummary;
    address: Address;
    paymentMethod: PaymentMethod;
  }) => Promise<Order>;
  cancelOrder: (orderId: string, reason?: string) => Promise<Order | null>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshOrders = async () => {
    setIsLoading(true);
    try {
      const list = await orderService.getOrders();
      setOrders(list);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshOrders();
  }, []);

  const getOrderById = (id: string): Order | null => {
    return orders.find((o) => o.id === id) || null;
  };

  const placeOrder = async (params: {
    cartItems: CartItem[];
    summary: CartSummary;
    address: Address;
    paymentMethod: PaymentMethod;
  }): Promise<Order> => {
    const newOrder = await orderService.createOrder(params);
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  };

  const cancelOrder = async (orderId: string, reason?: string): Promise<Order | null> => {
    const cancelled = await orderService.cancelOrder(orderId, reason);
    if (cancelled) {
      setOrders((prev) => prev.map((o) => (o.id === orderId ? cancelled : o)));
    }
    return cancelled;
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        isLoading,
        refreshOrders,
        getOrderById,
        placeOrder,
        cancelOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};
