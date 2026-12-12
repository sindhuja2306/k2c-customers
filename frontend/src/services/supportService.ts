import { SupportCategory, SupportTicket, FAQItem } from '../types/support';
import { mockFaqs } from '../data/mockFaqs';
import { storageService } from './storageService';

const TICKETS_STORAGE_KEY = 'k2c_customer_support_tickets';

const CATEGORY_LABELS: Record<SupportCategory, string> = {
  ORDER_ISSUE: 'Order Issue',
  PAYMENT_ISSUE: 'Payment / Refund Issue',
  DELIVERY_DELAY: 'Delivery Delay',
  PRODUCT_QUALITY: 'Produce Quality Complaint',
  REFUND_RETURN: 'Return / Replacement Request',
  GENERAL_ENQUIRY: 'General Enquiry',
};

class SupportService {
  async getFaqs(): Promise<FAQItem[]> {
    return mockFaqs;
  }

  async getTickets(): Promise<SupportTicket[]> {
    const list = await storageService.getItem<SupportTicket[]>(TICKETS_STORAGE_KEY);
    return list || [];
  }

  async createTicket(
    category: SupportCategory,
    description: string,
    relatedOrderId?: string
  ): Promise<SupportTicket> {
    const list = await this.getTickets();
    const ticketNumber = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;

    const newTicket: SupportTicket = {
      id: `tkt-${Date.now()}`,
      ticketNumber,
      category,
      categoryLabel: CATEGORY_LABELS[category] || 'Support Request',
      description,
      relatedOrderId,
      status: 'OPEN',
      createdAt: new Date().toISOString(),
    };

    const updated = [newTicket, ...list];
    await storageService.setItem(TICKETS_STORAGE_KEY, updated);
    return newTicket;
  }
}

export const supportService = new SupportService();
