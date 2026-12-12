import { APP_CONFIG } from '../constants/config';
import { User, AuthSession } from '../types/user';
import { apiClient } from './apiClient';
import { storageService } from './storageService';

export const mockDefaultUser: User = {
  id: 'usr-k2c-1001',
  fullName: 'Vamshi Krishna',
  mobileNumber: '9876543210',
  email: 'vamshi.krishna@example.com',
  role: 'CUSTOMER',
  isVerified: true,
  createdAt: '2026-01-15T08:00:00Z',
  deliveryCity: 'Hyderabad',
  preferredPincode: '500034',
};

class AuthService {
  async sendOtp(mobileNumber: string): Promise<{ success: boolean; message: string; testOtp?: string }> {
    if (APP_CONFIG.useMockMode) {
      // Simulate network latency
      await new Promise((r) => setTimeout(r, 600));
      return {
        success: true,
        message: 'OTP sent successfully to +91 ' + mobileNumber,
        testOtp: '1234', // For easy demonstration
      };
    }

    try {
      const response = await apiClient.post('/auth/send-otp', { mobile_number: mobileNumber });
      return response.data;
    } catch (e: any) {
      // Fallback in dev if server is down
      return {
        success: true,
        message: 'OTP sent in development mode',
        testOtp: '1234',
      };
    }
  }

  async verifyOtp(mobileNumber: string, otp: string): Promise<AuthSession> {
    if (APP_CONFIG.useMockMode) {
      await new Promise((r) => setTimeout(r, 700));
      
      const token = `k2c_token_${Date.now()}`;
      const user: User = {
        ...mockDefaultUser,
        mobileNumber,
      };

      await storageService.setSecureItem('auth_token', token);
      await storageService.setItem('auth_user', user);

      return {
        token,
        user,
        isAuthenticated: true,
      };
    }

    try {
      const response = await apiClient.post('/auth/verify-otp', {
        mobile_number: mobileNumber,
        otp,
      });

      const session: AuthSession = {
        token: response.data.token,
        user: response.data.user,
        isAuthenticated: true,
      };

      if (session.token) {
        await storageService.setSecureItem('auth_token', session.token);
      }
      if (session.user) {
        await storageService.setItem('auth_user', session.user);
      }

      return session;
    } catch (e) {
      // Dev fallback
      const token = `k2c_dev_token_${Date.now()}`;
      const user: User = { ...mockDefaultUser, mobileNumber };
      await storageService.setSecureItem('auth_token', token);
      await storageService.setItem('auth_user', user);
      return { token, user, isAuthenticated: true };
    }
  }

  async getCurrentSession(): Promise<AuthSession> {
    const token = await storageService.getSecureItem('auth_token');
    const user = await storageService.getItem<User>('auth_user');

    return {
      token,
      user,
      isAuthenticated: !!token && !!user,
    };
  }

  async updateProfile(updates: Partial<User>): Promise<User> {
    const current = await storageService.getItem<User>('auth_user');
    const updated: User = {
      ...(current || mockDefaultUser),
      ...updates,
      role: 'CUSTOMER', // enforce customer role strictly
    };

    await storageService.setItem('auth_user', updated);
    return updated;
  }

  async logout(): Promise<void> {
    await storageService.removeSecureItem('auth_token');
    await storageService.removeItem('auth_user');
  }
}

export const authService = new AuthService();
