import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList } from '../types/navigation';
import { useCart } from '../store/CartContext';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import { AppHeader } from '../components/common/AppHeader';
import { CartItemCard } from '../components/cart/CartItemCard';
import { CartBillSummary } from '../components/cart/CartBillSummary';
import { EmptyState } from '../components/common/EmptyState';
import { APP_CONFIG } from '../../src/constants/config';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'CartTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

export const CartScreen: React.FC<Props> = ({ navigation }) => {
  const { items, summary, itemCount, updateQuantity, removeFromCart, clearCart } = useCart();

  if (itemCount === 0) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />
        <AppHeader title="Fresh Basket" />
        <View style={styles.emptyContainer}>
          <EmptyState
            icon="basket-outline"
            title="Your basket is waiting for something fresh."
            description="Discover sweet seasonal mangoes and orchard-fresh fruits directly from our farmers."
            actionText="Explore the harvest"
            onAction={() =>
              navigation.navigate('MainTabs', {
                screen: 'ExploreTab',
                params: {},
              })
            }
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      <View style={styles.headerRow}>
        <Text style={styles.headerTitle}>Fresh Basket ({itemCount})</Text>
        <TouchableOpacity onPress={clearCart} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <Text style={styles.clearCartText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Items List */}
        <View style={styles.itemsSection}>
          {items.map((item) => (
            <CartItemCard
              key={item.id}
              item={item}
              onIncrement={() => updateQuantity(item.id, item.quantity + 1)}
              onDecrement={() => updateQuantity(item.id, item.quantity - 1)}
              onRemove={() => removeFromCart(item.id)}
              onPressProduct={() =>
                navigation.navigate('ProductDetails', {
                  productId: item.product.id,
                  initialProduct: item.product,
                })
              }
            />
          ))}
        </View>

        {/* Bill Summary */}
        <CartBillSummary summary={summary} />

        {/* Trust Guarantee card */}
        <View style={styles.guaranteeBox}>
          <Ionicons name="shield-checkmark" size={20} color={colors.primary} />
          <View style={styles.guaranteeContent}>
            <Text style={styles.guaranteeTitle}>Carbide-Free & Freshness Guarantee</Text>
            <Text style={styles.guaranteeDesc}>
              If any fruit doesn't meet premium harvest standards, get an instant replacement or refund.
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Checkout Bar */}
      <View style={styles.checkoutBar}>
        <View style={styles.totalInfo}>
          <Text style={styles.totalLabel}>Total Payable</Text>
          <Text style={styles.totalAmount}>
            {APP_CONFIG.currencySymbol}
            {summary.finalTotal}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.checkoutBtn}
          onPress={() => navigation.navigate('Checkout')}
          activeOpacity={0.88}
        >
          <Text style={styles.checkoutBtnText}>Proceed to Checkout</Text>
          <Ionicons name="arrow-forward" size={18} color={colors.surface} />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  headerTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  clearCartText: {
    ...typography.buttonSmall,
    color: colors.danger,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: 110,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  itemsSection: {
    marginBottom: spacing.sm,
  },
  guaranteeBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    backgroundColor: colors.primaryMuted,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  guaranteeContent: {
    flex: 1,
  },
  guaranteeTitle: {
    ...typography.buttonSmall,
    color: colors.primaryDark,
    fontWeight: '700',
  },
  guaranteeDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
    lineHeight: 16,
  },
  checkoutBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    ...shadows.medium,
  },
  totalInfo: {},
  totalLabel: {
    ...typography.caption,
    color: colors.textMuted,
  },
  totalAmount: {
    ...typography.priceLarge,
    color: colors.primaryDark,
  },
  checkoutBtn: {
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    height: 48,
    borderRadius: borderRadius.md,
  },
  checkoutBtnText: {
    ...typography.button,
    color: colors.surface,
  },
});
