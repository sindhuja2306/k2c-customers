import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { HeroCampaignBanner } from '../../types/product';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';

interface PromotionalBannerProps {
  banner: HeroCampaignBanner;
  onPress: () => void;
}

export const PromotionalBanner: React.FC<PromotionalBannerProps> = ({ banner, onPress }) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
      activeOpacity={0.92}
    >
      <Image
        source={{ uri: banner.image }}
        style={styles.backgroundImage}
        resizeMode="cover"
      />
      <View style={styles.overlay} />

      <View style={styles.content}>
        <View style={styles.tagBadge}>
          <Text style={styles.tagText}>{banner.tag}</Text>
        </View>

        <Text style={styles.title}>{banner.title}</Text>
        <Text style={styles.subtitle}>{banner.subtitle}</Text>

        <View style={styles.ctaButton}>
          <Text style={styles.ctaText}>{banner.ctaText}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 180,
    marginHorizontal: spacing.lg,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    position: 'relative',
    marginVertical: spacing.sm,
    ...shadows.card,
  },
  backgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(18, 51, 30, 0.72)', // rich agricultural dark tint
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'space-between',
    zIndex: 1,
  },
  tagBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.mangoGolden,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.primaryDark,
    letterSpacing: 0.8,
  },
  title: {
    ...typography.h2,
    color: colors.surface,
    marginTop: spacing.xs,
  },
  subtitle: {
    ...typography.bodySmall,
    color: 'rgba(255, 255, 255, 0.85)',
    maxWidth: 240,
    lineHeight: 16,
  },
  ctaButton: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: borderRadius.full,
    marginTop: spacing.xs,
  },
  ctaText: {
    ...typography.buttonSmall,
    color: colors.primaryDark,
    fontWeight: '700',
  },
});
