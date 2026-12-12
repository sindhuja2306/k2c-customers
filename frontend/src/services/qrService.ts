import { Product } from '../types/product';
import { mockProducts } from '../data/mockProducts';
import { apiClient } from './apiClient';
import { APP_CONFIG } from '../constants/config';

export interface QrVerificationResult {
  isValid: boolean;
  product?: Product;
  message?: string;
  verifiedAt?: string;
}

class QrService {
  async verifyQrCode(code: string): Promise<QrVerificationResult> {
    const cleanCode = code.trim().toUpperCase();

    if (APP_CONFIG.useMockMode) {
      await new Promise((r) => setTimeout(r, 600));

      // Match against mock products
      const matched = mockProducts.find(
        (p) =>
          p.origin?.verificationCode?.toUpperCase() === cleanCode ||
          p.origin?.batchNumber?.toUpperCase() === cleanCode ||
          p.id.toUpperCase() === cleanCode ||
          cleanCode.includes(p.id.toUpperCase())
      );

      if (matched) {
        return {
          isValid: true,
          product: matched,
          verifiedAt: new Date().toISOString(),
          message: 'Official K2C Produce Verification Certificate',
        };
      }

      // Check special case codes for easy demoing
      if (cleanCode.includes('BGP') || cleanCode === 'K2C-BGP-2026-01' || cleanCode === 'K2C-001') {
        return {
          isValid: true,
          product: mockProducts[0],
          verifiedAt: new Date().toISOString(),
          message: 'Official K2C Produce Verification Certificate',
        };
      }

      return {
        isValid: false,
        message: "We couldn't verify this code. Please check the QR code or contact K2C support.",
      };
    }

    try {
      const response = await apiClient.post<QrVerificationResult>('/qr/verify', {
        code: cleanCode,
      });
      return response.data;
    } catch {
      return {
        isValid: false,
        message: "We couldn't verify this code. Please check the QR code or contact K2C support.",
      };
    }
  }
}

export const qrService = new QrService();
