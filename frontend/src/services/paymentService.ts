import { PaymentMethod, PaymentStatus } from '../types/order';

export interface PaymentIntentResult {
  isSimulated: boolean;
  status: PaymentStatus;
  transactionId: string;
  message: string;
}

class PaymentService {
  /**
   * Simulated development payment flow.
   * Clearly marked as development simulation per requirement 18.
   */
  async processPayment(
    amount: number,
    method: PaymentMethod
  ): Promise<PaymentIntentResult> {
    // Simulate real gateway processing latency
    await new Promise((resolve) => setTimeout(resolve, 800));

    if (method === 'COD') {
      return {
        isSimulated: true,
        status: 'PENDING',
        transactionId: `COD-${Date.now()}`,
        message: 'Pay ₹' + amount + ' on delivery via Cash or UPI QR',
      };
    }

    return {
      isSimulated: true,
      status: 'PAID',
      transactionId: `TXN-DEV-${Date.now()}`,
      message: 'Simulated development payment completed successfully',
    };
  }
}

export const paymentService = new PaymentService();
