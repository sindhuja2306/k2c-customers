import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';
import { ProductOrigin } from '../../types/product';

interface TraceabilityBadgeProps {
  origin?: ProductOrigin;
}

export const TraceabilityBadge: React.FC<TraceabilityBadgeProps> = ({ origin }) => {
  if (!origin?.isVerified) return null;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconCircle}>
          <Ionicons name="shield-checkmark" size={18} color={colors.primary} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>100% Verified Farm Origin</Text>
          <Text style={styles.subtitle}>Traceable directly to the grower</Text>
        </View>
      </View>

      <View style={styles.detailsRow}>
        {origin.farmerName && (
          <View style={styles.item}>
            <Text style={styles.label}>Farmer</Text>
            <Text style={styles.value}>{origin.farmerName}</Text>
          </View>
        )}
        {origin.village && origin.district && (
          <View style={styles.item}>
            <Text style={styles.label}>Origin</Text>
            <Text style={styles.value}>{`${origin.village}, ${origin.district}`}</Text>
          </View>
        )}
        {origin.harvestDate && (
          <View style={styles.item}>
            <Text style={styles.label}>Harvested</Text>
            <Text style={styles.value}>{origin.harvestDate}</Text>
          </View>
        )}
      </View>

      {origin.certification && (
        <View style={styles.certPill}>
          <Ionicons name="checkmark-circle" size={14} color={colors.freshGreen} />
          <Text style={styles.certText}>{origin.certification}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.mintGreen,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: '#C8E6C9',
    padding: spacing.md,
    marginVertical: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
  },
  title: {
    ...typography.h4,
    fontSize: 14,
    color: colors.primaryDark,
  },
  subtitle: {
    ...typography.caption,
    color: colors.freshGreen,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: spacing.xs,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#C8E6C9',
  },
  item: {
    flex: 1,
  },
  label: {
    fontSize: 10,
    color: colors.textSecondary,
    textTransform: 'uppercase',
  },
  value: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
    marginTop: 2,
  },
  certPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: spacing.sm,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  certText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.freshGreen,
  },
});
