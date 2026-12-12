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
import { useOrders } from '../store/OrderContext';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import { OrderTimeline } from '../components/order/OrderTimeline';
import { APP_CONFIG } from '../constants/config';
import { LoadingState } from '../components/common/LoadingState';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderDetails'>;

export const OrderDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { orderId } = route.params;
  const { getOrderById, cancelOrder } = useOrders();
  const order = getOrderById(orderId);

  const [isCancelling, setIsCancelling] = useState(false);

  if (!order) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <LoadingState message="Locating order details..." />
      </SafeAreaView>
    );
  }

  const handleCancel = () => {
    Alert.alert(
      'Cancel Order',
      'Are you sure you want to cancel this order? This cannot be undone.',
      [
        { text: 'Keep Order', style: 'cancel' },
        {
          text: 'Cancel Order',
          style: 'destructive',
          onPress: async () => {
            setIsCancelling(true);
            try {
              await cancelOrder(order.id, 'Cancelled by customer');
              Alert.alert('Order Cancelled', 'Your order has been cancelled.');
            } catch (err: any) {
              Alert.alert('Error', err.message || 'Unable to cancel order.');
            } finally {
              setIsCancelling(false);
            }
          },
        },
      ]
    );
  };

  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Order Tracking</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate('Support', { relatedOrderId: order.id })}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="headset-outline" size={22} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Top Order Overview Banner */}
        <View style={styles.card}>
          <View style={styles.orderTopRow}>
            <View>
              <Text style={styles.orderId}>{order.orderNumber}</Text>
              <Text style={styles.orderDate}>Placed on {formattedDate}</Text>
            </View>

            <View style={styles.paymentMethodPill}>
              <Text style={styles.paymentMethodText}>{order.paymentMethod}</Text>
              <Text style={styles.paymentStatusText}>• {order.paymentStatus}</Text>
            </View>
          </View>

          {/* Quick QR Traceability shortcut if available */}
          {order.qrVerificationCode && (
            <TouchableOpacity
              style={styles.qrBanner}
              onPress={() =>
                navigation.navigate('QRResult', { qrCode: order.qrVerificationCode! })
              }
              activeOpacity={0.85}
            >
              <View style={styles.qrIconCircle}>
                <Ionicons name="qr-code-outline" size={18} color={colors.primary} />
              </View>
              <View style={styles.qrTextCol}>
                <Text style={styles.qrTitle}>Track Produce Origin</Text>
                <Text style={styles.qrSub}>Inspect verified orchard grower certificate</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.primary} />
            </TouchableOpacity>
          )}
        </View>

        {/* Live Delivery Journey Timeline */}
        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <Ionicons name="git-commit-outline" size={18} color={colors.primary} />
            <Text style={styles.cardTitle}>Delivery Journey</Text>
          </View>
          <OrderTimeline timeline={order.timeline} />
        </View>

        {/* Harvest Items Ordered */}
        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <Ionicons name="basket-outline" size={18} color={colors.primary} />
            <Text style={styles.cardTitle}>Harvest Items ({order.items.length})</Text>
          </View>

          <View style={styles.itemsList}>
            {order.items.map((item, idx) => (
              <View key={`${item.productId}_${idx}`} style={styles.itemRow}>
                <Image source={{ uri: item.image }} style={styles.itemImage} />
                <View style={styles.itemContent}>
                  <Text style={styles.varietyText}>{item.variety}</Text>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemUnit}>
                    {item.quantity} × {item.unit}
                  </Text>
                </View>
                <Text style={styles.itemPrice}>₹{item.itemTotal}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Shipping Address */}
        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <Ionicons name="location-outline" size={18} color={colors.primary} />
            <Text style={styles.cardTitle}>Delivery Address</Text>
          </View>

          <Text style={styles.addrName}>{order.shippingAddress.recipientName}</Text>
          <Text style={styles.addrLine}>
            {order.shippingAddress.houseBuilding}, {order.shippingAddress.streetLocality}
          </Text>
          <Text style={styles.addrLine}>
            {order.shippingAddress.villageTownCity}, {order.shippingAddress.district} -{' '}
            {order.shippingAddress.pincode}
          </Text>
          <Text style={styles.addrPhone}>Contact: +91 {order.shippingAddress.mobileNumber}</Text>
        </View>

        {/* Price & Billing Breakdown */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment Breakdown</Text>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Item Subtotal</Text>
            <Text style={styles.billValue}>₹{order.subtotal}</Text>
          </View>

          <View style={styles.billRow}>
            <Text style={styles.billLabel}>Delivery Charges</Text>
            <Text style={styles.billValue}>
              {order.deliveryCharge === 0 ? 'FREE' : `₹${order.deliveryCharge}`}
            </Text>
          </View>

          {order.discount > 0 && (
            <View style={styles.billRow}>
              <Text style={styles.billLabel}>Farmer Discount</Text>
              <Text style={[styles.billValue, styles.discountVal]}>-₹{order.discount}</Text>
            </View>
          )}

          <View style={styles.divider} />

          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Amount</Text>
            <Text style={styles.totalValue}>
              {APP_CONFIG.currencySymbol}
              {order.totalAmount}
            </Text>
          </View>
        </View>

        {/* Cancellation button if allowed */}
        {order.cancellationAllowed && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={handleCancel}
            disabled={isCancelling}
          >
            <Ionicons name="close-circle-outline" size={18} color={colors.danger} />
            <Text style={styles.cancelText}>
              {isCancelling ? 'Cancelling Order...' : 'Cancel Order'}
            </Text>
          </TouchableOpacity>
        )}
      </ScrollView>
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
    paddingBottom: spacing.xxxl,
    gap: spacing.md,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...shadows.subtle,
  },
  orderTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderId: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  orderDate: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  paymentMethodPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryMuted,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  paymentMethodText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  paymentStatusText: {
    fontSize: 11,
    color: colors.primaryDark,
  },
  qrBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.mintGreen,
    borderRadius: borderRadius.sm,
    padding: spacing.md,
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  qrIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrTextCol: {
    flex: 1,
  },
  qrTitle: {
    ...typography.buttonSmall,
    color: colors.primaryDark,
  },
  qrSub: {
    ...typography.caption,
    color: colors.freshGreen,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: spacing.md,
  },
  cardTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  itemsList: {
    gap: spacing.md,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemImage: {
    width: 50,
    height: 50,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceSubtle,
  },
  itemContent: {
    flex: 1,
    marginLeft: spacing.md,
  },
  varietyText: {
    ...typography.caption,
    color: colors.leafGreen,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  itemName: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  itemUnit: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  itemPrice: {
    ...typography.bodyMedium,
    color: colors.primaryDark,
    fontWeight: '700',
  },
  addrName: {
    ...typography.bodyMedium,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  addrLine: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  addrPhone: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 4,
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
  discountVal: {
    color: colors.success,
  },
  divider: {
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
  totalValue: {
    ...typography.priceLarge,
    color: colors.primaryDark,
  },
  cancelButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    padding: spacing.md,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.danger,
    backgroundColor: colors.dangerLight,
  },
  cancelText: {
    ...typography.button,
    color: colors.danger,
  },
});
