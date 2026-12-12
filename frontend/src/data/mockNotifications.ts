import { NotificationItem } from '../types/notification';

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif-01',
    title: 'Out for Delivery 🚚',
    message: 'Your order K2C-2026-89421 with Banginapalli Mangoes is out for delivery with our delivery partner.',
    category: 'ORDER',
    isRead: false,
    createdAt: '15 mins ago',
    orderId: 'ord-2026-001',
  },
  {
    id: 'notif-02',
    title: 'New Harvest: Himayat Mangoes Live! 🥭',
    message: 'Fresh batch of royal Himayat (Imam Pasand) mangoes harvested today from Nandyal orchards.',
    category: 'PROMOTIONAL',
    isRead: false,
    createdAt: '2 hours ago',
  },
  {
    id: 'notif-03',
    title: 'Order Confirmed: K2C-2026-89421',
    message: 'Farmer Venkata Ramana Reddy has hand-picked your mango batch from Krishna Valley Orchards.',
    category: 'ORDER',
    isRead: true,
    createdAt: 'Yesterday',
    orderId: 'ord-2026-001',
  },
  {
    id: 'notif-04',
    title: 'Cold-Pressed Groundnut Oil Back in Stock',
    message: 'Our traditional wooden-press ganuga groundnut oil from Rayalaseema farmers is now available.',
    category: 'FARM_UPDATE',
    isRead: true,
    createdAt: '3 days ago',
  },
];
