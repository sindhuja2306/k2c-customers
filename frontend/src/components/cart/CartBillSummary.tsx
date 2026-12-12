import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartSummary } from '../../types/cart';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';
import { APP_CONFIG } from '../../constants/config';

interface CartBillSummaryProps {
  summary: CartSummary;
}

export const CartBillSummary: React.FC<CartBillSummaryProps> = ({ summary }) => {
  const isFreeDelivery = summary.deliveryCharge === 0;
  const differenceForFree = summary.freeDeliveryThreshold - summary.subtotal;

  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>Bill Summary</Text>

      {/* Free Delivery Banner */}
      {differenceForFree > 0 ? (
        <View style={styles.deliveryHint}>
          <Ionicons name="sparkles" size={14} color={colors.warning} />
          <Text style={styles.deliveryHintText}>
            Add ₹{differenceForFree} more for <Text style={styles.bold}>FREE Delivery</Text>!
          </Text>
        </View>
      ) : (
        <View style={styles.deliveryFreeSuccess}>
          <Ionicons name="checkmark-circle" size={14} color={colors.success} />
          <Text style={styles.deliveryFreeSuccessText}>
            Congratulations! You unlocked FREE Delivery.
          </Text>
        </View>
      )}

      <View style={styles.row}>
        <Text style={styles.label}>Item Total ({summary.totalQuantity} items)</Text>
        <Text style={styles.value}>
          {APP_CONFIG.currencySymbol}
          {summary.subtotal}
        </Text>
      </View>

      <View style={styles.row}>
        <View style={styles.deliveryLabelRow}>
          <Text style={styles.label}>Delivery Partner Fee</Text>
        </View>
        <Text style={[styles.value, isFreeDelivery && styles.freeText]}>
          {isFreeDelivery ? 'FREE' : `${APP_CONFIG.currencySymbol}${summary.deliveryCharge}`}
        </Text>
      </View>

      {summary.discount > 0 && (
        <View style={styles.row}>
          <Text style={[styles.label, styles.discountText]}>Direct Farmer Discount</Text>
          <Text style={[styles.value, styles.discountText]}>
            -{APP_CONFIG.currencySymbol}
            {summary.discount}
          </Text>
        </View>
      )}

      <View style={styles.row}>
        <Text style={styles.label}>Taxes & Agricultural Cess</Text>
        <Text style={styles.value}>
          {summary.taxes > 0 ? `${APP_CONFIG.currencySymbol}${summary.taxes}` : 'Exempt'}
        </Text>
      </View>

      <View style={styles.divider} />

      <View style={styles.totalRow}>
        <View>
          <Text style={styles.totalLabel}>To Pay</Text>
          <Text style={styles.totalSub}>Inclusive of all charges</Text>
        </View>
        <Text style={styles.totalValue}>
          {APP_CONFIG.currencySymbol}
          {summary.finalTotal}
        </Text>
      </View>

      <View style={styles.trustBanner}>
        <Ionicons name="leaf-outline" size={14} color={colors.leafGreen} />
        <Text style={styles.trustText}>
          Direct payment goes towards supporting local orchard farmers.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginVertical: spacing.sm,
    ...shadows.subtle,
  },
  cardTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  deliveryHint: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.mangoLight,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.md,
    gap: 6,
  },
  deliveryHintText: {
    fontSize: 12,
    color: colors.textOnMango,
  },
  deliveryFreeSuccess: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.successLight,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.md,
    gap: 6,
  },
  deliveryFreeSuccessText: {
    fontSize: 12,
    color: colors.success,
    fontWeight: '600',
  },
  bold: {
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  deliveryLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  label: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
  },
  value: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  freeText: {
    color: colors.success,
    fontWeight: '700',
  },
  discountText: {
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
  totalSub: {
    ...typography.caption,
    color: colors.textMuted,
  },
  totalValue: {
    ...typography.priceLarge,
    color: colors.primaryDark,
  },
  trustBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.mintGreen,
    padding: spacing.sm,
    borderRadius: borderRadius.sm,
    marginTop: spacing.md,
  },
  trustText: {
    fontSize: 11,
    color: colors.primaryDark,
    flex: 1,
  },
});
