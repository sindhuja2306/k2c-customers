import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { PaymentMethod } from '../types/order';
import { useCart } from '../store/CartContext';
import { useAddress } from '../store/AddressContext';
import { useOrders } from '../store/OrderContext';
import { paymentService } from '../services/paymentService';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import { APP_CONFIG } from '../constants/config';
import { PrimaryButton } from '../components/common/PrimaryButton';

type Props = NativeStackScreenProps<RootStackParamList, 'Checkout'>;

interface PaymentOptionConfig {
  method: PaymentMethod;
  title: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
}

const PAYMENT_OPTIONS: PaymentOptionConfig[] = [
  {
    method: 'UPI',
    title: 'UPI (Instant & Free)',
    subtitle: 'Google Pay, PhonePe, Paytm, BHIM',
    icon: 'flash-outline',
  },
  {
    method: 'CARD',
    title: 'Credit / Debit Card',
    subtitle: 'Visa, MasterCard, RuPay',
    icon: 'card-outline',
  },
  {
    method: 'NET_BANKING',
    title: 'Net Banking',
    subtitle: 'All major Indian banks supported',
    icon: 'business-outline',
  },
  {
    method: 'COD',
    title: 'Cash / Pay on Delivery',
    subtitle: 'Pay via Cash or UPI at your doorstep',
    icon: 'cash-outline',
  },
];

export const CheckoutScreen: React.FC<Props> = ({ navigation }) => {
  const { items, summary, clearCart } = useCart();
  const { selectedAddress } = useAddress();
  const { placeOrder } = useOrders();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePlaceOrder = async () => {
    if (!selectedAddress) {
      Alert.alert('Delivery Address Required', 'Please select or add a delivery address to proceed.');
      return;
    }

    if (items.length === 0) {
      Alert.alert('Basket Empty', 'Your basket has no items.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Process simulated development payment
      const paymentResult = await paymentService.processPayment(
        summary.finalTotal,
        paymentMethod
      );

      // Create persistent order
      const newOrder = await placeOrder({
        cartItems: items,
        summary,
        address: selectedAddress,
        paymentMethod,
      });

      // Clear the user's cart
      clearCart();

      // Navigate to delight order confirmation screen
      navigation.replace('OrderConfirmation', { order: newOrder });
    } catch (err: any) {
      Alert.alert('Order Placement Failed', err?.message || 'Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Checkout</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 1. Delivery Address Card */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <Ionicons name="location-sharp" size={18} color={colors.primary} />
              <Text style={styles.sectionTitle}>Delivering To</Text>
            </View>
            <TouchableOpacity
              onPress={() => navigation.navigate('AddressList', { selectMode: true })}
            >
              <Text style={styles.changeAction}>
                {selectedAddress ? 'Change' : '+ Add Address'}
              </Text>
            </TouchableOpacity>
          </View>

          {selectedAddress ? (
            <View style={styles.addressBox}>
              <View style={styles.addressNameRow}>
                <Text style={styles.recipientName}>{selectedAddress.recipientName}</Text>
                <View style={styles.addressTypePill}>
                  <Text style={styles.addressTypeText}>{selectedAddress.type}</Text>
                </View>
              </View>
              <Text style={styles.addressText}>
                {selectedAddress.houseBuilding}, {selectedAddress.streetLocality}
              </Text>
              <Text style={styles.addressText}>
                {selectedAddress.villageTownCity}, {selectedAddress.district} -{' '}
                <Text style={styles.boldPincode}>{selectedAddress.pincode}</Text>
              </Text>
              <Text style={styles.phoneText}>Phone: +91 {selectedAddress.mobileNumber}</Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.noAddressBox}
              onPress={() => navigation.navigate('AddressForm', {})}
            >
              <Ionicons name="add-circle-outline" size={24} color={colors.primary} />
              <Text style={styles.noAddressText}>Tap to add delivery address</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* 2. Order Items Snapshot */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <Ionicons name="basket-outline" size={18} color={colors.primary} />
              <Text style={styles.sectionTitle}>Harvest Items ({items.length})</Text>
            </View>
          </View>

          <View style={styles.itemsList}>
            {items.map((item) => (
              <View key={item.id} style={styles.itemRow}>
                <Image
                  source={{ uri: item.product.images[0] }}
                  style={styles.itemThumb}
                  resizeMode="cover"
                />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {item.product.name}
                  </Text>
                  <Text style={styles.itemUnit}>
                    Qty: {item.quantity} × {item.selectedPack?.label || item.product.unit}
                  </Text>
                </View>
                <Text style={styles.itemTotal}>₹{item.itemTotal}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* 3. Payment Method Selection */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View style={styles.sectionHeaderLeft}>
              <Ionicons name="wallet-outline" size={18} color={colors.primary} />
              <Text style={styles.sectionTitle}>Payment Method</Text>
            </View>
          </View>

          {/* Dev Simulation Notice */}
          <View style={styles.simNotice}>
            <Ionicons name="information-circle" size={16} color={colors.primary} />
            <Text style={styles.simNoticeText}>
              Development simulation mode active. No actual payment charges will be levied.
            </Text>
          </View>

          <View style={styles.paymentOptionsList}>
            {PAYMENT_OPTIONS.map((opt) => {
              const isSelected = paymentMethod === opt.method;

              return (
                <TouchableOpacity
                  key={opt.method}
                  style={[styles.paymentCard, isSelected && styles.paymentCardSelected]}
                  onPress={() => setPaymentMethod(opt.method)}
                  activeOpacity={0.85}
                >
                  <View style={styles.paymentIconCircle}>
                    <Ionicons
                      name={opt.icon}
                      size={20}
                      color={isSelected ? colors.primary : colors.textSecondary}
                    />
                  </View>

                  <View style={styles.paymentInfo}>
                    <Text style={[styles.paymentTitle, isSelected && styles.paymentTitleSelected]}>
                      {opt.title}
                    </Text>
                    <Text style={styles.paymentSub}>{opt.subtitle}</Text>
                  </View>

                  <View style={[styles.radio, isSelected && styles.radioSelected]}>
                    {isSelected && <View style={styles.radioDot} />}
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* 4. Final Bill Breakdown */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Payment Summary</Text>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Item Subtotal</Text>
            <Text style={styles.billValue}>₹{summary.subtotal}</Text>
          </View>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Direct Farm Delivery Fee</Text>
            <Text style={[styles.billValue, summary.deliveryCharge === 0 && styles.freeValue]}>
              {summary.deliveryCharge === 0 ? 'FREE' : `₹${summary.deliveryCharge}`}
            </Text>
          </View>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Taxes & Cess</Text>
            <Text style={styles.billValue}>
              {summary.taxes > 0 ? `₹${summary.taxes}` : 'Exempt'}
            </Text>
          </View>

          <View style={styles.billDivider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Payable</Text>
            <Text style={styles.totalAmount}>₹{summary.finalTotal}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Place Order CTA */}
      <View style={styles.bottomBar}>
        <View style={styles.footerPrice}>
          <Text style={styles.footerLabel}>Total Amount</Text>
          <Text style={styles.footerTotal}>₹{summary.finalTotal}</Text>
        </View>

        <PrimaryButton
          title={isSubmitting ? 'Securing Order...' : `Place Order • ₹${summary.finalTotal}`}
          onPress={handlePlaceOrder}
          isLoading={isSubmitting}
          style={styles.placeOrderBtn}
        />
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  headerTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 110,
    gap: spacing.md,
  },
  sectionCard: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...shadows.subtle,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  changeAction: {
    ...typography.buttonSmall,
    color: colors.primary,
    fontWeight: '700',
  },
  addressBox: {
    backgroundColor: colors.background,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  addressNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  recipientName: {
    ...typography.bodyMedium,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  addressTypePill: {
    backgroundColor: colors.primaryMuted,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  addressTypeText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  addressText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  boldPincode: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  phoneText: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 4,
  },
  noAddressBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    borderRadius: borderRadius.sm,
  },
  noAddressText: {
    ...typography.buttonSmall,
    color: colors.primary,
  },
  itemsList: {
    gap: spacing.md,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemThumb: {
    width: 44,
    height: 44,
    borderRadius: 6,
    backgroundColor: colors.surfaceSubtle,
  },
  itemInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  itemName: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  itemUnit: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  itemTotal: {
    ...typography.bodyMedium,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  simNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.mintGreen,
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.md,
  },
  simNoticeText: {
    fontSize: 11,
    color: colors.primaryDark,
    flex: 1,
  },
  paymentOptionsList: {
    gap: spacing.sm,
  },
  paymentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    backgroundColor: colors.surface,
  },
  paymentCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.mintGreen,
  },
  paymentIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentTitle: {
    ...typography.bodyMedium,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  paymentTitleSelected: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
  paymentSub: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 1,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
    marginTop: spacing.xs,
  },
  billLabel: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  billValue: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  freeValue: {
    color: colors.success,
    fontWeight: '700',
  },
  billDivider: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginVertical: spacing.md,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  totalAmount: {
    ...typography.priceLarge,
    color: colors.primaryDark,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...shadows.medium,
  },
  footerPrice: {},
  footerLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  footerTotal: {
    ...typography.priceLarge,
    color: colors.primaryDark,
  },
  placeOrderBtn: {
    flex: 1,
    marginLeft: spacing.lg,
  },
});
