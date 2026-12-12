import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CartItem } from '../../types/cart';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';
import { APP_CONFIG } from '../../constants/config';
import { QuantitySelector } from '../common/QuantitySelector';

interface CartItemCardProps {
  item: CartItem;
  onIncrement: () => void;
  onDecrement: () => void;
  onRemove: () => void;
  onPressProduct?: () => void;
}

export const CartItemCard: React.FC<CartItemCardProps> = ({
  item,
  onIncrement,
  onDecrement,
  onRemove,
  onPressProduct,
}) => {
  return (
    <View style={styles.card}>
      <TouchableOpacity onPress={onPressProduct} activeOpacity={0.8}>
        <Image
          source={{ uri: item.product.images[0] }}
          style={styles.image}
          resizeMode="cover"
        />
      </TouchableOpacity>

      <View style={styles.info}>
        <View style={styles.topRow}>
          <Text style={styles.variety} numberOfLines={1}>
            {item.product.variety}
          </Text>
          <TouchableOpacity
            onPress={onRemove}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Ionicons name="close" size={18} color={colors.textMuted} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity onPress={onPressProduct} activeOpacity={0.8}>
          <Text style={styles.title} numberOfLines={2}>
            {item.product.name}
          </Text>
        </TouchableOpacity>

        {item.selectedPack ? (
          <Text style={styles.packText}>{item.selectedPack.label}</Text>
        ) : (
          <Text style={styles.packText}>{item.product.unit}</Text>
        )}

        <View style={styles.bottomRow}>
          <View style={styles.priceColumn}>
            <Text style={styles.unitPrice}>
              {APP_CONFIG.currencySymbol}
              {item.unitPrice} each
            </Text>
            <Text style={styles.itemTotal}>
              {APP_CONFIG.currencySymbol}
              {item.itemTotal}
            </Text>
          </View>

          <QuantitySelector
            quantity={item.quantity}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            size="small"
          />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...shadows.subtle,
  },
  image: {
    width: 76,
    height: 76,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.surfaceSubtle,
  },
  info: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  variety: {
    ...typography.caption,
    color: colors.leafGreen,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    ...typography.h4,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textPrimary,
    marginTop: 1,
  },
  packText: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
  },
  priceColumn: {},
  unitPrice: {
    ...typography.caption,
    color: colors.textMuted,
  },
  itemTotal: {
    ...typography.price,
    fontSize: 15,
    color: colors.primaryDark,
  },
});
