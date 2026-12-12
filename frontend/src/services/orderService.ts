import { Order, OrderItemSnapshot, PaymentMethod } from '../types/order';
import { Address } from '../types/address';
import { CartItem, CartSummary } from '../types/cart';
import { mockOrders } from '../data/mockOrders';
import { storageService } from './storageService';

const ORDERS_STORAGE_KEY = 'k2c_customer_orders_list';

class OrderService {
  async getOrders(): Promise<Order[]> {
    const saved = await storageService.getItem<Order[]>(ORDERS_STORAGE_KEY);
    if (!saved || saved.length === 0) {
      await storageService.setItem(ORDERS_STORAGE_KEY, mockOrders);
      return mockOrders;
    }
    return saved;
  }

  async getOrderById(orderId: string): Promise<Order | null> {
    const list = await this.getOrders();
    return list.find((o) => o.id === orderId) || null;
  }

  async createOrder(params: {
    cartItems: CartItem[];
    summary: CartSummary;
    address: Address;
    paymentMethod: PaymentMethod;
  }): Promise<Order> {
    const list = await this.getOrders();
    const orderNumber = `K2C-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
    const newId = `ord-${Date.now()}`;

    const items: OrderItemSnapshot[] = params.cartItems.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      variety: item.product.variety,
      unit: item.selectedPack?.label || item.product.unit,
      packLabel: item.selectedPack?.label,
      price: item.unitPrice,
      quantity: item.quantity,
      image: item.product.images[0],
      itemTotal: item.itemTotal,
    }));

    const newOrder: Order = {
      id: newId,
      orderNumber,
      createdAt: new Date().toISOString(),
      items,
      itemCount: items.length,
      subtotal: params.summary.subtotal,
      deliveryCharge: params.summary.deliveryCharge,
      discount: params.summary.discount,
      taxes: params.summary.taxes,
      totalAmount: params.summary.finalTotal,
      status: 'PLACED',
      paymentStatus: params.paymentMethod === 'COD' ? 'PENDING' : 'PAID',
      paymentMethod: params.paymentMethod,
      shippingAddress: params.address,
      estimatedDelivery: 'Tomorrow by 2:00 PM',
      cancellationAllowed: true,
      canReturn: false,
      qrVerificationCode: items[0]?.productId ? `K2C-QR-${orderNumber}` : undefined,
      timeline: [
        {
          status: 'PLACED',
          label: 'Order Placed',
          description: 'Your order was sent to our regional farmer packing hub',
          timestamp: 'Just now',
          completed: true,
          current: true,
        },
        {
          status: 'CONFIRMED',
          label: 'Confirmed by Farmer',
          description: 'Farmer has scheduled harvest picking',
          completed: false,
          current: false,
        },
        {
          status: 'PACKED',
          label: 'Packed at Farm',
          description: 'Inspected for maturity and packed in breathable boxes',
          completed: false,
          current: false,
        },
        {
          status: 'SHIPPED',
          label: 'In Transit',
          description: 'Dispatched to direct city hub',
          completed: false,
          current: false,
        },
        {
          status: 'OUT_FOR_DELIVERY',
          label: 'Out for Delivery',
          description: 'Direct to your door',
          completed: false,
          current: false,
        },
        {
          status: 'DELIVERED',
          label: 'Delivered',
          description: 'Delivered fresh',
          completed: false,
          current: false,
        },
      ],
    };

    const updated = [newOrder, ...list];
    await storageService.setItem(ORDERS_STORAGE_KEY, updated);
    return newOrder;
  }

  async cancelOrder(orderId: string, reason?: string): Promise<Order | null> {
    const list = await this.getOrders();
    const idx = list.findIndex((o) => o.id === orderId);
    if (idx === -1) return null;

    const order = list[idx];
    if (!order.cancellationAllowed) {
      throw new Error('This order cannot be cancelled as it is already packed/in transit.');
    }

    order.status = 'CANCELLED';
    order.cancellationAllowed = false;
    order.timeline.push({
      status: 'CANCELLED',
      label: 'Order Cancelled',
      description: reason || 'Cancelled by customer',
      timestamp: 'Just now',
      completed: true,
      current: true,
    });

    list[idx] = order;
    await storageService.setItem(ORDERS_STORAGE_KEY, list);
    return order;
  }
}

export const orderService = new OrderService();
