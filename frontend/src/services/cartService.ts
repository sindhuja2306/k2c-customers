import { CartItem, CartSummary } from '../types/cart';
import { Product, PackOption } from '../types/product';
import { APP_CONFIG } from '../constants/config';
import { storageService } from './storageService';

const CART_STORAGE_KEY = 'k2c_customer_cart_items';

class CartService {
  async getStoredCart(): Promise<CartItem[]> {
    const items = await storageService.getItem<CartItem[]>(CART_STORAGE_KEY);
    return items || [];
  }

  async persistCart(items: CartItem[]): Promise<void> {
    await storageService.setItem(CART_STORAGE_KEY, items);
  }

  createCartItemId(productId: string, packId?: string): string {
    return packId ? `${productId}_${packId}` : productId;
  }

  calculateSummary(items: CartItem[]): CartSummary {
    const itemCount = items.length;
    const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.itemTotal, 0);

    const deliveryCharge =
      subtotal === 0 || subtotal >= APP_CONFIG.freeDeliveryThreshold
        ? 0
        : APP_CONFIG.defaultDeliveryFee;

    const discount = 0;
    const taxes = Math.round(subtotal * APP_CONFIG.gstPercentage);
    const finalTotal = subtotal - discount + deliveryCharge + taxes;

    return {
      itemCount,
      totalQuantity,
      subtotal,
      discount,
      deliveryCharge,
      freeDeliveryThreshold: APP_CONFIG.freeDeliveryThreshold,
      taxes,
      finalTotal,
      isServiceable: true,
    };
  }

  buildCartItem(product: Product, quantity: number, pack?: PackOption): CartItem {
    const unitPrice = pack ? (pack.offerPrice || pack.price) : (product.offerPrice || product.price);
    const id = this.createCartItemId(product.id, pack?.id);

    return {
      id,
      product,
      quantity,
      selectedPack: pack,
      unitPrice,
      itemTotal: unitPrice * quantity,
    };
  }
}

export const cartService = new CartService();
