import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { Product } from '../../types/product';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';
import { PriceDisplay } from '../common/PriceDisplay';
import { AddToCartButton } from '../common/AddToCartButton';
import { useCart } from '../../store/CartContext';

interface ProductCardProps {
  product: Product;
  onPress: () => void;
  width?: number | string;
}

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80';

export const ProductCard: React.FC<ProductCardProps> = ({ product, onPress, width }) => {
  const { getItemQuantity, addToCart, updateQuantity } = useCart();
  const quantity = getItemQuantity(product.id);

  const handleAdd = () => {
    addToCart(product, 1);
  };

  const handleIncrement = () => {
    updateQuantity(product.id, quantity + 1);
  };

  const handleDecrement = () => {
    updateQuantity(product.id, quantity - 1);
  };

  const imageUrl = product.images?.[0] || FALLBACK_IMAGE;

  return (
    <TouchableOpacity
      style={[styles.card, width ? { width: width as any } : {}]}
      onPress={onPress}
      activeOpacity={0.88}
      accessibilityRole="button"
      accessibilityLabel={`${product.name}, price ${product.price} rupees`}
    >
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />

        {product.isSeasonal && (
          <View style={styles.seasonBadge}>
            <Text style={styles.seasonText}>SEASONAL</Text>
          </View>
        )}

        {product.origin?.isVerified && (
          <View style={styles.verifiedPill}>
            <Text style={styles.verifiedText}>✓ Traceable</Text>
          </View>
        )}

        {!product.inStock && (
          <View style={styles.outOfStockOverlay}>
            <Text style={styles.outOfStockOverlayText}>Sold Out</Text>
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.varietyText} numberOfLines={1}>
          {product.variety}
        </Text>
        <Text style={styles.productName} numberOfLines={2}>
          {product.name}
        </Text>

        <Text style={styles.unitText}>{product.unit}</Text>

        <View style={styles.bottomRow}>
          <PriceDisplay
            price={product.price}
            offerPrice={product.offerPrice}
            size="small"
            showDiscountBadge={false}
          />

          <AddToCartButton
            quantity={quantity}
            inStock={product.inStock}
            onAdd={handleAdd}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
            size="small"
          />
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
    ...shadows.card,
  },
  imageContainer: {
    width: '100%',
    height: 140,
    backgroundColor: colors.surfaceSubtle,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  seasonBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.mangoGolden,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  seasonText: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.primaryDark,
    letterSpacing: 0.5,
  },
  verifiedPill: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(26, 67, 41, 0.85)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  verifiedText: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.surface,
  },
  outOfStockOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.75)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outOfStockOverlayText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.danger,
    backgroundColor: colors.dangerLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  content: {
    padding: spacing.md,
    flex: 1,
    justifyContent: 'space-between',
  },
  varietyText: {
    ...typography.caption,
    color: colors.leafGreen,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  productName: {
    ...typography.h4,
    fontSize: 14,
    lineHeight: 18,
    color: colors.textPrimary,
    minHeight: 36,
  },
  unitText: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 2,
    marginBottom: spacing.xs,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
    paddingTop: spacing.xs,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.borderLight,
  },
});
