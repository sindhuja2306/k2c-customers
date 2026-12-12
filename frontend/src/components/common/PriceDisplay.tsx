import React from 'react';
import { StyleSheet, Text, View, TextStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { APP_CONFIG } from '../../constants/config';

interface PriceDisplayProps {
  price: number;
  offerPrice?: number;
  size?: 'small' | 'medium' | 'large';
  unit?: string;
  showDiscountBadge?: boolean;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  offerPrice,
  size = 'medium',
  unit,
  showDiscountBadge = true,
}) => {
  const currentPrice = offerPrice !== undefined && offerPrice < price ? offerPrice : price;
  const originalPrice = offerPrice !== undefined && offerPrice < price ? price : null;

  const discountPercent =
    originalPrice && originalPrice > currentPrice
      ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
      : null;

  const getPriceStyle = (): TextStyle => {
    switch (size) {
      case 'small':
        return { fontSize: 15, fontWeight: '700', lineHeight: 18 };
      case 'large':
        return typography.priceLarge;
      case 'medium':
      default:
        return typography.price;
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.priceRow}>
        <Text style={[styles.currency, getPriceStyle()]}>
          {APP_CONFIG.currencySymbol}
          {currentPrice}
        </Text>

        {originalPrice && (
          <Text style={styles.originalPrice}>
            {APP_CONFIG.currencySymbol}
            {originalPrice}
          </Text>
        )}

        {unit && <Text style={styles.unitText}>/ {unit}</Text>}
      </View>

      {showDiscountBadge && discountPercent && discountPercent > 0 && (
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>{discountPercent}% OFF</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  currency: {
    color: colors.primaryDark,
  },
  originalPrice: {
    ...typography.bodySmall,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  unitText: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  discountBadge: {
    backgroundColor: colors.mangoLight,
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  discountText: {
    fontSize: 10,
    fontWeight: '700',
    color: colors.textOnMango,
  },
});
