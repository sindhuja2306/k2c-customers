export type NotificationCategory = 'ORDER' | 'PROMOTIONAL' | 'ALERT' | 'FARM_UPDATE';

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  isRead: boolean;
  createdAt: string;
  orderId?: string;
  actionUrl?: string;
}
