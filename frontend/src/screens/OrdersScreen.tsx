import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  StatusBar,
} from 'react-native';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList } from '../types/navigation';
import { useOrders } from '../store/OrderContext';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { AppHeader } from '../components/common/AppHeader';
import { OrderCard } from '../components/order/OrderCard';
import { EmptyState } from '../components/common/EmptyState';
import { LoadingState } from '../components/common/LoadingState';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'OrdersTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

type FilterTab = 'ALL' | 'ACTIVE' | 'DELIVERED' | 'CANCELLED';

export const OrdersScreen: React.FC<Props> = ({ navigation }) => {
  const { orders, isLoading, refreshOrders } = useOrders();
  const [activeTab, setActiveTab] = useState<FilterTab>('ALL');
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await refreshOrders();
    setRefreshing(false);
  };

  const filteredOrders = orders.filter((order) => {
    if (activeTab === 'ACTIVE') {
      return (
        order.status === 'PLACED' ||
        order.status === 'CONFIRMED' ||
        order.status === 'PACKED' ||
        order.status === 'SHIPPED' ||
        order.status === 'OUT_FOR_DELIVERY'
      );
    }
    if (activeTab === 'DELIVERED') {
      return order.status === 'DELIVERED';
    }
    if (activeTab === 'CANCELLED') {
      return order.status === 'CANCELLED';
    }
    return true;
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      <AppHeader
        title="My Orders"
        showSearchIcon
        onSearchPress={() => navigation.navigate('Search', {})}
        onCartPress={() => navigation.navigate('MainTabs', { screen: 'CartTab' })}
      />

      {/* Filter Tabs */}
      <View style={styles.tabsRow}>
        {(['ALL', 'ACTIVE', 'DELIVERED', 'CANCELLED'] as FilterTab[]).map((tab) => {
          const isSelected = activeTab === tab;
          const count = orders.filter((o) => {
            if (tab === 'ACTIVE')
              return ['PLACED', 'CONFIRMED', 'PACKED', 'SHIPPED', 'OUT_FOR_DELIVERY'].includes(
                o.status
              );
            if (tab === 'DELIVERED') return o.status === 'DELIVERED';
            if (tab === 'CANCELLED') return o.status === 'CANCELLED';
            return true;
          }).length;

          return (
            <TouchableOpacity
              key={tab}
              style={[styles.tabButton, isSelected && styles.tabButtonSelected]}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.8}
            >
              <Text style={[styles.tabText, isSelected && styles.tabTextSelected]}>
                {tab.charAt(0) + tab.slice(1).toLowerCase()} ({count})
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
      >
        {isLoading ? (
          <LoadingState message="Fetching your order history..." />
        ) : filteredOrders.length === 0 ? (
          <EmptyState
            icon="receipt-outline"
            title="Your first K2C order is waiting."
            description="When you place an order for fresh mangoes or farm produce, you can track it here from harvest to delivery."
            actionText="Start Shopping"
            onAction={() =>
              navigation.navigate('MainTabs', {
                screen: 'HomeTab',
              })
            }
          />
        ) : (
          <View style={styles.ordersList}>
            {filteredOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                onPress={() => navigation.navigate('OrderDetails', { orderId: order.id })}
              />
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.surface,
  },
  tabsRow: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
    gap: spacing.xs,
  },
  tabButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
  },
  tabButtonSelected: {
    backgroundColor: colors.primary,
  },
  tabText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  tabTextSelected: {
    color: colors.surface,
    fontWeight: '700',
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  ordersList: {
    gap: spacing.sm,
  },
});
