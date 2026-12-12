import { NavigatorScreenParams } from '@react-navigation/native';
import { Product } from './product';
import { Order } from './order';
import { Address } from './address';

export type MainTabParamList = {
  HomeTab: undefined;
  ExploreTab: { categorySlug?: string } | undefined;
  CartTab: undefined;
  OrdersTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  ProductDetails: { productId: string; initialProduct?: Product };
  Search: { initialQuery?: string };
  QRScanner: undefined;
  QRResult: { qrCode: string };
  Login: { returnScreen?: keyof RootStackParamList };
  OTP: { mobileNumber: string; returnScreen?: keyof RootStackParamList };
  Checkout: undefined;
  OrderConfirmation: { order: Order };
  OrderDetails: { orderId: string };
  AddressList: { selectMode?: boolean };
  AddressForm: { address?: Address };
  Notifications: undefined;
  Support: { relatedOrderId?: string };
};
