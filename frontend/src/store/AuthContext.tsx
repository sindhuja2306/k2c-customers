import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { User, AuthSession } from '../types/user';
import { authService, mockDefaultUser } from '../services/authService';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  sendOtp: (phone: string) => Promise<{ success: boolean; message: string; testOtp?: string }>;
  verifyOtp: (phone: string, otp: string) => Promise<boolean>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const session = await authService.getCurrentSession();
        if (session.isAuthenticated && session.user) {
          setUser(session.user);
          setToken(session.token);
        } else {
          // Provide default demo user for seamless commercial demonstration
          setUser(mockDefaultUser);
          setToken('demo_token');
        }
      } catch (err) {
        console.warn('[AuthProvider] Init failed:', err);
      } finally {
        setIsLoading(false);
      }
    };
    initAuth();
  }, []);

  const sendOtp = async (phone: string) => {
    return await authService.sendOtp(phone);
  };

  const verifyOtp = async (phone: string, otp: string): Promise<boolean> => {
    try {
      const session = await authService.verifyOtp(phone, otp);
      if (session.isAuthenticated && session.user) {
        setUser(session.user);
        setToken(session.token);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    const updated = await authService.updateProfile(updates);
    setUser(updated);
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        sendOtp,
        verifyOtp,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
