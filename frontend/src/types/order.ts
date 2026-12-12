import { Address } from './address';

export type OrderStatus =
  | 'PLACED'
  | 'CONFIRMED'
  | 'PACKED'
  | 'SHIPPED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'PAYMENT_FAILED'
  | 'RETURN_REQUESTED'
  | 'REFUNDED';

export type PaymentStatus = 'PENDING' | 'PAID' | 'FAILED' | 'REFUNDED';

export type PaymentMethod = 'UPI' | 'CARD' | 'NET_BANKING' | 'COD';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  variety: string;
  unit: string;
  packLabel?: string;
  price: number;
  quantity: number;
  image: string;
  itemTotal: number;
}

export interface OrderTimelineStep {
  status: OrderStatus;
  label: string;
  description: string;
  timestamp?: string;
  completed: boolean;
  current: boolean;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. "K2C-2026-89421"
  createdAt: string;
  items: OrderItemSnapshot[];
  itemCount: number;
  subtotal: number;
  deliveryCharge: number;
  discount: number;
  taxes: number;
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  shippingAddress: Address;
  timeline: OrderTimelineStep[];
  estimatedDelivery?: string;
  cancellationAllowed: boolean;
  canReturn?: boolean;
  qrVerificationCode?: string;
}
