import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Address } from '../../types/address';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';
import { shadows } from '../../theme/shadows';

interface AddressCardProps {
  address: Address;
  isSelected?: boolean;
  onSelect?: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  selectable?: boolean;
}

export const AddressCard: React.FC<AddressCardProps> = ({
  address,
  isSelected = false,
  onSelect,
  onEdit,
  onDelete,
  selectable = true,
}) => {
  return (
    <TouchableOpacity
      style={[styles.card, isSelected && styles.cardSelected]}
      onPress={onSelect}
      disabled={!selectable}
      activeOpacity={0.88}
    >
      <View style={styles.topRow}>
        <View style={styles.typeBadge}>
          <Ionicons
            name={
              address.type === 'HOME'
                ? 'home-outline'
                : address.type === 'WORK'
                ? 'briefcase-outline'
                : 'location-outline'
            }
            size={14}
            color={colors.primary}
          />
          <Text style={styles.typeText}>{address.type}</Text>
        </View>

        {address.isDefault && (
          <View style={styles.defaultPill}>
            <Text style={styles.defaultText}>DEFAULT</Text>
          </View>
        )}

        {selectable && (
          <View style={[styles.radioCircle, isSelected && styles.radioCircleSelected]}>
            {isSelected && <View style={styles.radioInner} />}
          </View>
        )}
      </View>

      <Text style={styles.name}>{address.recipientName}</Text>
      <Text style={styles.phone}>+91 {address.mobileNumber}</Text>

      <Text style={styles.addressLine}>
        {address.houseBuilding}, {address.streetLocality}
      </Text>
      <Text style={styles.addressLine}>
        {address.villageTownCity}, {address.district}, {address.state} -{' '}
        <Text style={styles.pincode}>{address.pincode}</Text>
      </Text>

      {address.landmark ? (
        <Text style={styles.landmark}>Landmark: {address.landmark}</Text>
      ) : null}

      {(onEdit || onDelete) && (
        <View style={styles.actionsRow}>
          {onEdit && (
            <TouchableOpacity style={styles.actionBtn} onPress={onEdit}>
              <Ionicons name="create-outline" size={16} color={colors.primary} />
              <Text style={styles.actionText}>Edit</Text>
            </TouchableOpacity>
          )}

          {onDelete && !address.isDefault && (
            <TouchableOpacity style={styles.actionBtn} onPress={onDelete}>
              <Ionicons name="trash-outline" size={16} color={colors.danger} />
              <Text style={[styles.actionText, { color: colors.danger }]}>Delete</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    borderWidth: 1.5,
    borderColor: colors.borderLight,
    marginBottom: spacing.md,
    ...shadows.subtle,
  },
  cardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.mintGreen,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  typeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.primaryMuted,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  typeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primaryDark,
  },
  defaultPill: {
    backgroundColor: colors.mangoLight,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  defaultText: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.textOnMango,
    letterSpacing: 0.5,
  },
  radioCircle: {
    marginLeft: 'auto',
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioCircleSelected: {
    borderColor: colors.primary,
  },
  radioInner: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  name: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  phone: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  addressLine: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  pincode: {
    fontWeight: '700',
    color: colors.textPrimary,
  },
  landmark: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 4,
    fontStyle: 'italic',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginTop: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.borderLight,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    ...typography.buttonSmall,
    color: colors.primary,
  },
});
