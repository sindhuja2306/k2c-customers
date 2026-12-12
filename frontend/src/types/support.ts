export type SupportCategory =
  | 'ORDER_ISSUE'
  | 'PAYMENT_ISSUE'
  | 'DELIVERY_DELAY'
  | 'PRODUCT_QUALITY'
  | 'REFUND_RETURN'
  | 'GENERAL_ENQUIRY';

export interface SupportTicket {
  id: string;
  ticketNumber: string;
  category: SupportCategory;
  categoryLabel: string;
  relatedOrderId?: string;
  description: string;
  status: 'OPEN' | 'IN_REVIEW' | 'RESOLVED';
  createdAt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Orders' | 'Delivery' | 'Produce & Quality' | 'Payments' | 'Refunds';
}
