import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

interface QuantitySelectorProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  max?: number;
  size?: 'small' | 'medium';
}

export const QuantitySelector: React.FC<QuantitySelectorProps> = ({
  quantity,
  onIncrement,
  onDecrement,
  min = 1,
  max = 99,
  size = 'medium',
}) => {
  const isSmall = size === 'small';

  return (
    <View style={[styles.container, isSmall && styles.containerSmall]}>
      <TouchableOpacity
        style={[styles.button, isSmall && styles.buttonSmall]}
        onPress={onDecrement}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        accessibilityLabel="Decrease quantity"
      >
        <Ionicons
          name={quantity === 1 ? 'trash-outline' : 'remove'}
          size={isSmall ? 14 : 18}
          color={quantity === 1 ? colors.danger : colors.primary}
        />
      </TouchableOpacity>

      <Text style={[styles.quantityText, isSmall && styles.quantityTextSmall]}>
        {quantity}
      </Text>

      <TouchableOpacity
        style={[styles.button, isSmall && styles.buttonSmall]}
        onPress={onIncrement}
        disabled={quantity >= max}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        accessibilityLabel="Increase quantity"
      >
        <Ionicons
          name="add"
          size={isSmall ? 14 : 18}
          color={quantity >= max ? colors.textMuted : colors.primary}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryMuted,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.primary,
    paddingHorizontal: 4,
    height: 36,
  },
  containerSmall: {
    height: 30,
    borderRadius: 6,
  },
  button: {
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonSmall: {
    width: 22,
    height: 22,
  },
  quantityText: {
    ...typography.button,
    color: colors.primaryDark,
    minWidth: 26,
    textAlign: 'center',
  },
  quantityTextSmall: {
    fontSize: 13,
    minWidth: 20,
  },
});
