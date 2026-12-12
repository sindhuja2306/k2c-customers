import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Order, OrderStatus } from '../../types/order';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';
import { APP_CONFIG } from '../../constants/config';

interface OrderCardProps {
  order: Order;
  onPress: () => void;
}

const getStatusBadge = (status: OrderStatus) => {
  switch (status) {
    case 'DELIVERED':
      return { label: 'Delivered', color: colors.success, bg: colors.successLight };
    case 'OUT_FOR_DELIVERY':
      return { label: 'Out for Delivery', color: colors.primaryDark, bg: colors.mangoLight };
    case 'SHIPPED':
      return { label: 'In Transit', color: colors.info, bg: colors.infoLight };
    case 'PACKED':
      return { label: 'Packed at Farm', color: colors.freshGreen, bg: colors.mintGreen };
    case 'CONFIRMED':
      return { label: 'Confirmed', color: colors.freshGreen, bg: colors.mintGreen };
    case 'CANCELLED':
      return { label: 'Cancelled', color: colors.danger, bg: colors.dangerLight };
    case 'PLACED':
    default:
      return { label: 'Order Placed', color: colors.warning, bg: colors.warningLight };
  }
};

export const OrderCard: React.FC<OrderCardProps> = ({ order, onPress }) => {
  const badge = getStatusBadge(order.status);
  const formattedDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.88}
    >
      <View style={styles.topRow}>
        <View>
          <Text style={styles.orderNumber}>{order.orderNumber}</Text>
          <Text style={styles.date}>{formattedDate}</Text>
        </View>

        <View style={[styles.statusBadge, { backgroundColor: badge.bg }]}>
          <Text style={[styles.statusText, { color: badge.color }]}>{badge.label}</Text>
        </View>
      </View>

      {/* Item thumbnails row */}
      <View style={styles.thumbnailsRow}>
        <View style={styles.imagesGroup}>
          {order.items.slice(0, 3).map((item, idx) => (
            <Image
              key={`${item.productId}_${idx}`}
              source={{ uri: item.image }}
              style={styles.thumbImage}
            />
          ))}
          {order.items.length > 3 && (
            <View style={styles.moreCircle}>
              <Text style={styles.moreText}>+{order.items.length - 3}</Text>
            </View>
          )}
        </View>

        <View style={styles.itemsSummary}>
          <Text style={styles.itemsCount} numberOfLines={1}>
            {order.items.map((i) => i.name).join(', ')}
          </Text>
          <Text style={styles.subtext}>
            {order.itemCount} {order.itemCount === 1 ? 'item' : 'items'}
          </Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <View>
          <Text style={styles.totalLabel}>Total Amount</Text>
          <Text style={styles.totalValue}>
            {APP_CONFIG.currencySymbol}
            {order.totalAmount}
          </Text>
        </View>

        <View style={styles.detailsBtn}>
          <Text style={styles.detailsText}>View Details</Text>
          <Ionicons name="chevron-forward" size={14} color={colors.primary} />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginBottom: spacing.md,
    ...shadows.subtle,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  orderNumber: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  date: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  thumbnailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.borderLight,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  imagesGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  thumbImage: {
    width: 44,
    height: 44,
    borderRadius: 8,
    marginRight: 6,
    backgroundColor: colors.surfaceSubtle,
  },
  moreCircle: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
  },
  itemsSummary: {
    flex: 1,
  },
  itemsCount: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  subtext: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  totalLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  totalValue: {
    ...typography.price,
    color: colors.primaryDark,
  },
  detailsBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryMuted,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: borderRadius.sm,
  },
  detailsText: {
    ...typography.buttonSmall,
    color: colors.primaryDark,
  },
});
