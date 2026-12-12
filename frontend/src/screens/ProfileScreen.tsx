import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList } from '../types/navigation';
import { useAuth } from '../store/AuthContext';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import { APP_CONFIG } from '../constants/config';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'ProfileTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

interface MenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle?: string;
  onPress: () => void;
  showChevron?: boolean;
  danger?: boolean;
}

const MenuItem: React.FC<MenuItemProps> = ({
  icon,
  title,
  subtitle,
  onPress,
  showChevron = true,
  danger = false,
}) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress} activeOpacity={0.75}>
    <View style={[styles.menuIconCircle, danger && styles.menuIconCircleDanger]}>
      <Ionicons name={icon} size={18} color={danger ? colors.danger : colors.primary} />
    </View>
    <View style={styles.menuTextCol}>
      <Text style={[styles.menuTitle, danger && styles.menuTitleDanger]}>{title}</Text>
      {subtitle ? <Text style={styles.menuSubtitle}>{subtitle}</Text> : null}
    </View>
    {showChevron && (
      <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
    )}
  </TouchableOpacity>
);

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to log out of your K2C Customer account?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await logout();
        },
      },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Account Deletion Request',
      'As per DPDP rules, submitting a request will initiate permanent deletion of your customer profile and addresses within 7 business days.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Submit Request',
          style: 'destructive',
          onPress: () => {
            Alert.alert('Request Registered', 'Your account deletion request has been submitted to K2C privacy officers.');
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* User Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitials}>
              {user?.fullName
                ? user.fullName
                    .split(' ')
                    .map((n) => n[0])
                    .join('')
                    .toUpperCase()
                : 'K2C'}
            </Text>
          </View>

          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.fullName || 'Guest Customer'}</Text>
            <View style={styles.phoneRow}>
              <Ionicons name="call-outline" size={13} color={colors.textSecondary} />
              <Text style={styles.userPhone}>
                {user?.mobileNumber ? `+91 ${user.mobileNumber}` : 'Not logged in'}
              </Text>
              {user?.isVerified && (
                <View style={styles.verifiedPill}>
                  <Text style={styles.verifiedPillText}>✓ Verified</Text>
                </View>
              )}
            </View>
            <Text style={styles.roleTag}>CUSTOMER ACCOUNT</Text>
          </View>
        </View>

        {/* 1. My Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>My Account</Text>
          <View style={styles.cardGroup}>
            <MenuItem
              icon="receipt-outline"
              title="My Orders"
              subtitle="Track active shipments & past deliveries"
              onPress={() => navigation.navigate('MainTabs', { screen: 'OrdersTab' })}
            />
            <View style={styles.divider} />
            <MenuItem
              icon="location-outline"
              title="Saved Addresses"
              subtitle="Manage delivery locations & pincodes"
              onPress={() => navigation.navigate('AddressList', {})}
            />
            <View style={styles.divider} />
            <MenuItem
              icon="notifications-outline"
              title="Notifications"
              subtitle="Order dispatches & season launches"
              onPress={() => navigation.navigate('Notifications')}
            />
          </View>
        </View>

        {/* 2. Customer Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Customer Support</Text>
          <View style={styles.cardGroup}>
            <MenuItem
              icon="help-circle-outline"
              title="Help & FAQ"
              subtitle="Ripening tips, delivery areas & quality pledge"
              onPress={() => navigation.navigate('Support', {})}
            />
            <View style={styles.divider} />
            <MenuItem
              icon="chatbox-ellipses-outline"
              title="Raise Support Request"
              subtitle="Report an issue with produce or delivery"
              onPress={() => navigation.navigate('Support', {})}
            />
          </View>
        </View>

        {/* 3. Information & Brand Policies */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>About & Policies</Text>
          <View style={styles.cardGroup}>
            <MenuItem
              icon="leaf-outline"
              title="About K2C Agro Tech"
              subtitle="Connecting Farmers to Customers"
              onPress={() =>
                Alert.alert(
                  'About K2C Agro Tech India Pvt. Ltd.',
                  'K2C is an Indian agriculture & agri-commerce platform connecting dedicated farmers directly with customers. We guarantee natural, carbide-free ripening, verified provenance, and fair remuneration for farmers.'
                )
              }
            />
            <View style={styles.divider} />
            <MenuItem
              icon="shield-outline"
              title="Privacy Policy"
              onPress={() =>
                Alert.alert(
                  'Privacy Policy',
                  'K2C Customer App respects user data protection principles under DPDP Act. We never sell personal information or share private farmer records.'
                )
              }
            />
            <View style={styles.divider} />
            <MenuItem
              icon="document-text-outline"
              title="Terms & Conditions"
              onPress={() =>
                Alert.alert(
                  'Terms & Conditions',
                  'Fresh produce is subject to harvest availability and natural weather conditions. All prices and weights are measured at source packaging.'
                )
              }
            />
            <View style={styles.divider} />
            <MenuItem
              icon="repeat-outline"
              title="Cancellation & Replacement Policy"
              onPress={() =>
                Alert.alert(
                  'Freshness Guarantee',
                  'Orders can be cancelled before dispatch. Damaged or defective fruit is eligible for 100% free replacement or refund when reported within 24 hours of delivery.'
                )
              }
            />
          </View>
        </View>

        {/* 4. Settings & Account Controls */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Account & Security</Text>
          <View style={styles.cardGroup}>
            <MenuItem
              icon="log-out-outline"
              title="Sign Out"
              onPress={handleLogout}
              showChevron={false}
              danger
            />
            <View style={styles.divider} />
            <MenuItem
              icon="trash-outline"
              title="Request Account Deletion"
              onPress={handleDeleteAccount}
              showChevron={false}
              danger
            />
          </View>
        </View>

        {/* App Version Info */}
        <View style={styles.footer}>
          <Text style={styles.versionText}>
            K2C Customer App • v{APP_CONFIG.version}
          </Text>
          <Text style={styles.companyText}>{APP_CONFIG.companyName}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.borderLight,
    marginBottom: spacing.xl,
    ...shadows.card,
  },
  avatarCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.primaryDark,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.mangoGolden,
  },
  avatarInitials: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.mangoGolden,
  },
  profileInfo: {
    flex: 1,
    marginLeft: spacing.lg,
  },
  userName: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  userPhone: {
    ...typography.bodySmall,
    color: colors.textSecondary,
  },
  verifiedPill: {
    backgroundColor: colors.mintGreen,
    paddingHorizontal: 6,
    paddingVertical: 1,
    borderRadius: 4,
    marginLeft: 4,
  },
  verifiedPillText: {
    fontSize: 9,
    fontWeight: '700',
    color: colors.freshGreen,
  },
  roleTag: {
    fontSize: 9,
    fontWeight: '800',
    color: colors.textMuted,
    letterSpacing: 0.8,
    marginTop: 4,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: spacing.sm,
    paddingLeft: spacing.xs,
  },
  cardGroup: {
    backgroundColor: colors.surface,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
    ...shadows.subtle,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  menuIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.primaryMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconCircleDanger: {
    backgroundColor: colors.dangerLight,
  },
  menuTextCol: {
    flex: 1,
    marginLeft: spacing.md,
  },
  menuTitle: {
    ...typography.bodyMedium,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  menuTitleDanger: {
    color: colors.danger,
  },
  menuSubtitle: {
    ...typography.caption,
    color: colors.textMuted,
    marginTop: 1,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.borderLight,
    marginLeft: 54,
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  versionText: {
    ...typography.caption,
    color: colors.textMuted,
    fontWeight: '600',
  },
  companyText: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 2,
  },
});
