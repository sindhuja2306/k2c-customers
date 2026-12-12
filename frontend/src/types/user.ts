export interface User {
  id: string;
  fullName: string;
  mobileNumber: string;
  email?: string;
  role: 'CUSTOMER'; // strictly customer role
  isVerified: boolean;
  createdAt: string;
  avatarUrl?: string;
  preferredPincode?: string;
  deliveryCity?: string;
}

export interface AuthSession {
  token: string | null;
  user: User | null;
  isAuthenticated: boolean;
}
