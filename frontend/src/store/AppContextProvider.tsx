import React, { ReactNode } from 'react';
import { AuthProvider } from './AuthContext';
import { CartProvider } from './CartContext';
import { AddressProvider } from './AddressContext';
import { OrderProvider } from './OrderContext';
import { NotificationProvider } from './NotificationContext';

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <AuthProvider>
      <AddressProvider>
        <CartProvider>
          <OrderProvider>
            <NotificationProvider>{children}</NotificationProvider>
          </OrderProvider>
        </CartProvider>
      </AddressProvider>
    </AuthProvider>
  );
};
