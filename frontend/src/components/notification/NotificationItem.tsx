import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NotificationItem as NotificationItemType } from '../../types/notification';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';
import { spacing, borderRadius } from '../../theme/spacing';

interface NotificationItemProps {
  notification: NotificationItemType;
  onPress: () => void;
}

const getCategoryIcon = (category: NotificationItemType['category']) => {
  switch (category) {
    case 'ORDER':
      return { name: 'bag-check', color: colors.primary, bg: colors.primaryMuted };
    case 'PROMOTIONAL':
      return { name: 'sparkles', color: colors.mangoGolden, bg: colors.mangoLight };
    case 'FARM_UPDATE':
      return { name: 'leaf', color: colors.freshGreen, bg: colors.mintGreen };
    case 'ALERT':
    default:
      return { name: 'notifications', color: colors.info, bg: colors.infoLight };
  }
};

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onPress,
}) => {
  const iconConfig = getCategoryIcon(notification.category);

  return (
    <TouchableOpacity
      style={[styles.container, !notification.isRead && styles.unreadContainer]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={[styles.iconCircle, { backgroundColor: iconConfig.bg }]}>
        <Ionicons name={iconConfig.name as any} size={20} color={iconConfig.color} />
      </View>

      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text
            style={[styles.title, !notification.isRead && styles.unreadTitle]}
            numberOfLines={1}
          >
            {notification.title}
          </Text>
          <Text style={styles.time}>{notification.createdAt}</Text>
        </View>

        <Text style={styles.message} numberOfLines={3}>
          {notification.message}
        </Text>
      </View>

      {!notification.isRead && <View style={styles.unreadDot} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
    position: 'relative',
  },
  unreadContainer: {
    backgroundColor: colors.backgroundWarm,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
    paddingRight: spacing.sm,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  title: {
    ...typography.bodyMedium,
    fontWeight: '600',
    color: colors.textPrimary,
    flex: 1,
    marginRight: spacing.sm,
  },
  unreadTitle: {
    fontWeight: '700',
    color: colors.primaryDark,
  },
  time: {
    ...typography.caption,
    color: colors.textMuted,
  },
  message: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  unreadDot: {
    position: 'absolute',
    top: spacing.md,
    right: spacing.md,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.mangoGolden,
  },
});
