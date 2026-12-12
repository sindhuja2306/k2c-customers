import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { borderRadius, spacing } from '../../theme/spacing';
import { QuantitySelector } from './QuantitySelector';

interface AddToCartButtonProps {
  quantity: number;
  inStock?: boolean;
  onAdd: () => void;
  onIncrement: () => void;
  onDecrement: () => void;
  size?: 'small' | 'medium';
}

export const AddToCartButton: React.FC<AddToCartButtonProps> = ({
  quantity,
  inStock = true,
  onAdd,
  onIncrement,
  onDecrement,
  size = 'small',
}) => {
  if (!inStock) {
    return (
      <View style={[styles.outOfStockBadge, size === 'small' && styles.smallBadge]}>
        <Text style={styles.outOfStockText}>Out of stock</Text>
      </View>
    );
  }

  if (quantity > 0) {
    return (
      <QuantitySelector
        quantity={quantity}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
        size={size}
      />
    );
  }

  const isSmall = size === 'small';

  return (
    <TouchableOpacity
      style={[styles.addButton, isSmall && styles.addButtonSmall]}
      onPress={onAdd}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel="Add to basket"
    >
      <Text style={[styles.addText, isSmall && styles.addTextSmall]}>ADD</Text>
      <Ionicons name="add" size={isSmall ? 14 : 16} color={colors.primary} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: borderRadius.sm,
    height: 36,
    paddingHorizontal: spacing.md,
    gap: 4,
  },
  addButtonSmall: {
    height: 30,
    paddingHorizontal: spacing.sm,
    borderRadius: 6,
  },
  addText: {
    ...typography.button,
    color: colors.primary,
    fontWeight: '700',
  },
  addTextSmall: {
    fontSize: 12,
  },
  outOfStockBadge: {
    backgroundColor: colors.surfaceSubtle,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  smallBadge: {
    height: 30,
    borderRadius: 6,
  },
  outOfStockText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textMuted,
  },
});
