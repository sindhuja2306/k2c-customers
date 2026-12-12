import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { Category } from '../../types/product';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';

interface CategoryTileProps {
  category: Category;
  isSelected?: boolean;
  onPress: () => void;
  variant?: 'card' | 'chip';
}

export const CategoryTile: React.FC<CategoryTileProps> = ({
  category,
  isSelected = false,
  onPress,
  variant = 'card',
}) => {
  if (variant === 'chip') {
    return (
      <TouchableOpacity
        style={[styles.chip, isSelected && styles.chipSelected]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
          {category.name}
        </Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={[styles.card, isSelected && styles.cardSelected]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>
      <Text style={styles.name} numberOfLines={1}>
        {category.name}
      </Text>
      <Text style={styles.count}>{category.itemCount} varieties</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 96,
    alignItems: 'center',
    marginRight: spacing.md,
  },
  cardSelected: {
    transform: [{ scale: 1.03 }],
  },
  imageWrapper: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: colors.surfaceSubtle,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: colors.borderLight,
    marginBottom: spacing.xs,
    ...shadows.subtle,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  name: {
    ...typography.label,
    color: colors.textPrimary,
    textAlign: 'center',
    fontWeight: '600',
  },
  count: {
    ...typography.caption,
    color: colors.textMuted,
    fontSize: 10,
    marginTop: 1,
  },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  chipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  chipText: {
    ...typography.buttonSmall,
    color: colors.textPrimary,
  },
  chipTextSelected: {
    color: colors.surface,
    fontWeight: '700',
  },
});
