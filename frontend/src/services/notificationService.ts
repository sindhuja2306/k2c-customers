import { NotificationItem } from '../types/notification';
import { mockNotifications } from '../data/mockNotifications';
import { storageService } from './storageService';

const NOTIFICATIONS_STORAGE_KEY = 'k2c_customer_notifications';

class NotificationService {
  async getNotifications(): Promise<NotificationItem[]> {
    const saved = await storageService.getItem<NotificationItem[]>(NOTIFICATIONS_STORAGE_KEY);
    if (!saved || saved.length === 0) {
      await storageService.setItem(NOTIFICATIONS_STORAGE_KEY, mockNotifications);
      return mockNotifications;
    }
    return saved;
  }

  async markAsRead(id: string): Promise<NotificationItem[]> {
    const list = await this.getNotifications();
    const updated = list.map((n) => (n.id === id ? { ...n, isRead: true } : n));
    await storageService.setItem(NOTIFICATIONS_STORAGE_KEY, updated);
    return updated;
  }

  async markAllAsRead(): Promise<NotificationItem[]> {
    const list = await this.getNotifications();
    const updated = list.map((n) => ({ ...n, isRead: true }));
    await storageService.setItem(NOTIFICATIONS_STORAGE_KEY, updated);
    return updated;
  }

  async getUnreadCount(): Promise<number> {
    const list = await this.getNotifications();
    return list.filter((n) => !n.isRead).length;
  }
}

export const notificationService = new NotificationService();
