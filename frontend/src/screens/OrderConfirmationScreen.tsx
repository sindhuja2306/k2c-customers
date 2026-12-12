import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  Image,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import { PrimaryButton, SecondaryButton } from '../components/common/PrimaryButton';
import { APP_CONFIG } from '../constants/config';

type Props = NativeStackScreenProps<RootStackParamList, 'OrderConfirmation'>;

export const OrderConfirmationScreen: React.FC<Props> = ({ navigation, route }) => {
  const { order } = route.params;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={colors.primaryDark} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        {/* Top Celebratory Header */}
        <View style={styles.topBanner}>
          <View style={styles.celebrationCircle}>
            <Ionicons name="checkmark-sharp" size={42} color={colors.surface} />
          </View>
          <Text style={styles.bannerTitle}>Order Placed Successfully!</Text>
          <Text style={styles.bannerSubtitle}>
            Your harvest request has been received and sent to our farmer network.
          </Text>

          <View style={styles.orderNumberPill}>
            <Text style={styles.orderNumberLabel}>Order ID:</Text>
            <Text style={styles.orderNumberText}>{order.orderNumber}</Text>
          </View>
        </View>

        {/* Order Details Card */}
        <View style={styles.card}>
          {/* Estimated Delivery */}
          <View style={styles.estimateRow}>
            <View style={styles.estimateIconCircle}>
              <Ionicons name="bicycle" size={20} color={colors.primary} />
            </View>
            <View style={styles.estimateTextCol}>
              <Text style={styles.estimateLabel}>Estimated Farm Dispatch</Text>
              <Text style={styles.estimateValue}>{order.estimatedDelivery || 'Tomorrow by 2:00 PM'}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Delivery Address */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionHeading}>Delivering To</Text>
            <Text style={styles.recipientName}>{order.shippingAddress.recipientName}</Text>
            <Text style={styles.addressLine}>
              {order.shippingAddress.houseBuilding}, {order.shippingAddress.streetLocality}
            </Text>
            <Text style={styles.addressLine}>
              {order.shippingAddress.villageTownCity}, {order.shippingAddress.district} -{' '}
              {order.shippingAddress.pincode}
            </Text>
          </View>

          <View style={styles.divider} />

          {/* Items Summary */}
          <View style={styles.infoSection}>
            <Text style={styles.sectionHeading}>Items Ordered ({order.items.length})</Text>
            {order.items.map((item, idx) => (
              <View key={`${item.productId}_${idx}`} style={styles.itemRow}>
                <Image source={{ uri: item.image }} style={styles.itemThumb} />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName} numberOfLines={1}>
                    {item.name}
                  </Text>
                  <Text style={styles.itemQty}>
                    {item.quantity} × {item.unit}
                  </Text>
                </View>
                <Text style={styles.itemPrice}>₹{item.itemTotal}</Text>
              </View>
            ))}
          </View>

          <View style={styles.divider} />

          {/* Total Row */}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Total Amount Paid</Text>
            <Text style={styles.totalValue}>
              {APP_CONFIG.currencySymbol}
              {order.totalAmount}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <PrimaryButton
            title="Track Order Journey"
            onPress={() => navigation.replace('OrderDetails', { orderId: order.id })}
            style={styles.primaryBtn}
          />

          <SecondaryButton
            title="Continue Shopping"
            onPress={() => navigation.replace('MainTabs', { screen: 'HomeTab' })}
            style={styles.secondaryBtn}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.backgroundWarm,
  },
  scrollContent: {
    paddingBottom: spacing.xxxl,
  },
  topBanner: {
    backgroundColor: colors.primaryDark,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxxl,
    alignItems: 'center',
    borderBottomLeftRadius: borderRadius.xl,
    borderBottomRightRadius: borderRadius.xl,
  },
  celebrationCircle: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: colors.freshGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
    borderWidth: 3,
    borderColor: colors.mangoGolden,
  },
  bannerTitle: {
    ...typography.h2,
    color: colors.surface,
    textAlign: 'center',
    marginBottom: spacing.xs,
  },
  bannerSubtitle: {
    ...typography.bodySmall,
    color: 'rgba(255, 255, 255, 0.85)',
    textAlign: 'center',
    maxWidth: 280,
    lineHeight: 18,
    marginBottom: spacing.lg,
  },
  orderNumberPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: borderRadius.full,
  },
  orderNumberLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
  },
  orderNumberText: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.mangoGolden,
    letterSpacing: 0.8,
  },
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: spacing.lg,
    marginTop: -spacing.xl,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...shadows.card,
  },
  estimateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.mintGreen,
    padding: spacing.md,
    borderRadius: borderRadius.md,
  },
  estimateIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  estimateTextCol: {},
  estimateLabel: {
    ...typography.caption,
    color: colors.freshGreen,
    fontWeight: '600',
  },
  estimateValue: {
    ...typography.bodyMedium,
    color: colors.primaryDark,
    fontWeight: '700',
    marginTop: 1,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginVertical: spacing.lg,
  },
  infoSection: {},
  sectionHeading: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  recipientName: {
    ...typography.bodyMedium,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  addressLine: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginTop: 2,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  itemThumb: {
    width: 40,
    height: 40,
    borderRadius: 6,
    backgroundColor: colors.surfaceSubtle,
  },
  itemInfo: {
    flex: 1,
    marginLeft: spacing.md,
  },
  itemName: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  itemQty: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 1,
  },
  itemPrice: {
    ...typography.bodySmall,
    color: colors.primaryDark,
    fontWeight: '700',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  totalValue: {
    ...typography.priceLarge,
    color: colors.primaryDark,
  },
  actionsContainer: {
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  primaryBtn: {
    width: '100%',
  },
  secondaryBtn: {
    width: '100%',
  },
});
