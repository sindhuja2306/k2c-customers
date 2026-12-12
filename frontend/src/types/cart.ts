import { Product, PackOption } from './product';

export interface CartItem {
  id: string; // unique cart item id (e.g. productId_packId)
  product: Product;
  quantity: number;
  selectedPack?: PackOption;
  unitPrice: number;
  itemTotal: number;
}

export interface CartSummary {
  itemCount: number;
  totalQuantity: number;
  subtotal: number;
  discount: number;
  deliveryCharge: number;
  freeDeliveryThreshold: number;
  taxes: number;
  finalTotal: number;
  isServiceable?: boolean;
}
