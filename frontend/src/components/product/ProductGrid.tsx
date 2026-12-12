import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Product } from '../../types/product';
import { ProductCard } from './ProductCard';
import { spacing } from '../../theme/spacing';

interface ProductGridProps {
  products: Product[];
  onProductPress: (product: Product) => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onProductPress }) => {
  return (
    <View style={styles.grid}>
      {products.map((product) => (
        <View key={product.id} style={styles.column}>
          <ProductCard
            product={product}
            onPress={() => onProductPress(product)}
          />
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  column: {
    width: '48.5%',
    marginBottom: spacing.sm,
  },
});
