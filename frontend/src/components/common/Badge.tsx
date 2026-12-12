import React from 'react';
import { StyleSheet, Text, View, ViewStyle, TextStyle } from 'react-native';
import { colors } from '../../theme/colors';

interface BadgeProps {
  label: string;
  variant?: 'primary' | 'mango' | 'success' | 'warning' | 'danger' | 'neutral';
  size?: 'small' | 'medium';
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  label,
  variant = 'neutral',
  size = 'small',
  icon,
}) => {
  const getBadgeStyle = (): ViewStyle => {
    switch (variant) {
      case 'primary':
        return { backgroundColor: colors.primaryMuted, borderColor: colors.primary };
      case 'mango':
        return { backgroundColor: colors.mangoLight, borderColor: colors.mangoBright };
      case 'success':
        return { backgroundColor: colors.successLight, borderColor: colors.success };
      case 'warning':
        return { backgroundColor: colors.warningLight, borderColor: colors.warning };
      case 'danger':
        return { backgroundColor: colors.dangerLight, borderColor: colors.danger };
      case 'neutral':
      default:
        return { backgroundColor: colors.surfaceSubtle, borderColor: colors.border };
    }
  };

  const getTextStyle = (): TextStyle => {
    switch (variant) {
      case 'primary':
        return { color: colors.primaryDark };
      case 'mango':
        return { color: colors.textOnMango };
      case 'success':
        return { color: colors.success };
      case 'warning':
        return { color: colors.warning };
      case 'danger':
        return { color: colors.danger };
      case 'neutral':
      default:
        return { color: colors.textSecondary };
    }
  };

  const isSmall = size === 'small';

  return (
    <View
      style={[
        styles.badge,
        getBadgeStyle(),
        isSmall ? styles.smallBadge : styles.mediumBadge,
      ]}
    >
      {icon}
      <Text style={[styles.text, getTextStyle(), isSmall && styles.smallText]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
    borderWidth: 0.5,
    gap: 4,
  },
  smallBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  mediumBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  text: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  smallText: {
    fontSize: 10,
  },
});
