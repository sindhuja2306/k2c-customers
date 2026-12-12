import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Modal,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList } from '../types/navigation';
import { Product, Category } from '../types/product';
import { productService, ProductFilterOptions } from '../services/productService';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import { AppHeader } from '../components/common/AppHeader';
import { SearchBar } from '../components/common/SearchBar';
import { ProductGrid } from '../components/product/ProductGrid';
import { LoadingState } from '../components/common/LoadingState';
import { EmptyState } from '../components/common/EmptyState';
import { PrimaryButton } from '../components/common/PrimaryButton';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'ExploreTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

type SortOption = 'newest' | 'price_asc' | 'price_desc' | 'popular';

export const ExploreScreen: React.FC<Props> = ({ navigation, route }) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>(
    route.params?.categorySlug || 'all'
  );
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Filter & Sort State
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [inStockOnly, setInStockOnly] = useState(false);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);

  useEffect(() => {
    if (route.params?.categorySlug) {
      setSelectedCategory(route.params.categorySlug);
    }
  }, [route.params?.categorySlug]);

  useEffect(() => {
    const fetchCats = async () => {
      const cats = await productService.getCategories();
      setCategories(cats);
    };
    fetchCats();
  }, []);

  const loadProducts = async () => {
    setIsLoading(true);
    try {
      const filters: ProductFilterOptions = {
        categorySlug: selectedCategory,
        sortBy,
        inStockOnly,
      };
      const prods = await productService.getProducts(filters);
      setProducts(prods);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, [selectedCategory, sortBy, inStockOnly]);

  const handleProductPress = (product: Product) => {
    navigation.navigate('ProductDetails', {
      productId: product.id,
      initialProduct: product,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      <AppHeader
        title="Explore Produce"
        showSearchIcon
        onSearchPress={() => navigation.navigate('Search', {})}
        onCartPress={() => navigation.navigate('MainTabs', { screen: 'CartTab' })}
      />

      {/* Category selector horizontal bar */}
      <View style={styles.categoryBarContainer}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoryScroll}
        >
          <TouchableOpacity
            style={[
              styles.categoryPill,
              selectedCategory === 'all' && styles.categoryPillSelected,
            ]}
            onPress={() => setSelectedCategory('all')}
          >
            <Text
              style={[
                styles.categoryText,
                selectedCategory === 'all' && styles.categoryTextSelected,
              ]}
            >
              All Produce
            </Text>
          </TouchableOpacity>

          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              style={[
                styles.categoryPill,
                selectedCategory === cat.slug && styles.categoryPillSelected,
              ]}
              onPress={() => setSelectedCategory(cat.slug)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat.slug && styles.categoryTextSelected,
                ]}
              >
                {cat.name}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Sub-bar with count and Filter/Sort Button */}
      <View style={styles.filterActionBar}>
        <Text style={styles.resultsCount}>
          {products.length} {products.length === 1 ? 'variety available' : 'varieties available'}
        </Text>

        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setIsFilterModalVisible(true)}
          activeOpacity={0.8}
        >
          <Ionicons name="filter" size={16} color={colors.primary} />
          <Text style={styles.filterButtonText}>Filter & Sort</Text>
          {(sortBy !== 'newest' || inStockOnly) && <View style={styles.filterActiveDot} />}
        </TouchableOpacity>
      </View>

      {/* Product List / Grid */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {isLoading ? (
          <LoadingState message="Fetching produce catalog..." />
        ) : products.length === 0 ? (
          <EmptyState
            icon="leaf-outline"
            title="Nothing fresh here yet."
            description="No harvest varieties found matching the selected filter criteria."
            actionText="Clear Filters"
            onAction={() => {
              setSelectedCategory('all');
              setInStockOnly(false);
              setSortBy('newest');
            }}
          />
        ) : (
          <ProductGrid
            products={products}
            onProductPress={handleProductPress}
          />
        )}
      </ScrollView>

      {/* Filter and Sort Modal */}
      <Modal
        visible={isFilterModalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setIsFilterModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Filter & Sort</Text>
              <TouchableOpacity
                onPress={() => setIsFilterModalVisible(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <Ionicons name="close" size={24} color={colors.textPrimary} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody}>
              {/* Sort By Section */}
              <Text style={styles.filterSectionTitle}>Sort By</Text>
              <View style={styles.sortOptions}>
                {[
                  { key: 'newest', label: 'New Harvest Arrivals' },
                  { key: 'popular', label: 'Most Popular / Rated' },
                  { key: 'price_asc', label: 'Price: Low to High' },
                  { key: 'price_desc', label: 'Price: High to Low' },
                ].map((option) => (
                  <TouchableOpacity
                    key={option.key}
                    style={styles.sortRow}
                    onPress={() => setSortBy(option.key as SortOption)}
                  >
                    <Text style={styles.sortLabel}>{option.label}</Text>
                    <View
                      style={[
                        styles.radio,
                        sortBy === option.key && styles.radioSelected,
                      ]}
                    >
                      {sortBy === option.key && <View style={styles.radioDot} />}
                    </View>
                  </TouchableOpacity>
                ))}
              </View>

              <View style={styles.divider} />

              {/* Availability Filter */}
              <Text style={styles.filterSectionTitle}>Availability</Text>
              <TouchableOpacity
                style={styles.checkboxRow}
                onPress={() => setInStockOnly((prev) => !prev)}
              >
                <Text style={styles.checkboxLabel}>Show In Stock Only</Text>
                <View
                  style={[
                    styles.checkbox,
                    inStockOnly && styles.checkboxSelected,
                  ]}
                >
                  {inStockOnly && (
                    <Ionicons name="checkmark" size={14} color={colors.surface} />
                  )}
                </View>
              </TouchableOpacity>
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={() => {
                  setSortBy('newest');
                  setInStockOnly(false);
                }}
              >
                <Text style={styles.resetText}>Reset All</Text>
              </TouchableOpacity>

              <PrimaryButton
                title="Apply Filters"
                onPress={() => setIsFilterModalVisible(false)}
                style={styles.applyBtn}
              />
            </View>
          </View>
        </View>
      </Modal>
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
    paddingVertical: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  categoryBarContainer: {
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
    paddingVertical: spacing.sm,
  },
  categoryScroll: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  categoryPill: {
    paddingHorizontal: spacing.md,
    paddingVertical: 7,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  categoryPillSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryText: {
    ...typography.buttonSmall,
    color: colors.textSecondary,
  },
  categoryTextSelected: {
    color: colors.surface,
    fontWeight: '700',
  },
  filterActionBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  resultsCount: {
    ...typography.caption,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 5,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.primaryMuted,
  },
  filterButtonText: {
    ...typography.buttonSmall,
    color: colors.primary,
  },
  filterActiveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.mangoGolden,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    maxHeight: '75%',
    paddingBottom: spacing.xxl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  modalTitle: {
    ...typography.h3,
    color: colors.textPrimary,
  },
  modalBody: {
    padding: spacing.lg,
  },
  filterSectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  sortOptions: {
    gap: spacing.md,
  },
  sortRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.xs,
  },
  sortLabel: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  radio: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    borderColor: colors.primary,
  },
  radioDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.primary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginVertical: spacing.lg,
  },
  checkboxRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  checkboxLabel: {
    ...typography.bodyMedium,
    color: colors.textPrimary,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  modalFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.borderLight,
  },
  resetButton: {
    padding: spacing.md,
  },
  resetText: {
    ...typography.button,
    color: colors.textSecondary,
  },
  applyBtn: {
    flex: 1,
    marginLeft: spacing.lg,
  },
});
