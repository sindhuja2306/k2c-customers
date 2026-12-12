import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  RefreshControl,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { MainTabParamList, RootStackParamList } from '../types/navigation';
import { Product, Category, HeroCampaignBanner } from '../types/product';
import { productService } from '../services/productService';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import { AppHeader } from '../components/common/AppHeader';
import { SearchBar } from '../components/common/SearchBar';
import { SectionHeader } from '../components/common/SectionHeader';
import { PromotionalBanner } from '../components/product/PromotionalBanner';
import { CategoryTile } from '../components/product/CategoryTile';
import { ProductCard } from '../components/product/ProductCard';
import { LoadingState } from '../components/common/LoadingState';

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'HomeTab'>,
  NativeStackScreenProps<RootStackParamList>
>;

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [banners, setBanners] = useState<HeroCampaignBanner[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadHomeData = async () => {
    try {
      const [prods, cats, ban] = await Promise.all([
        productService.getProducts(),
        productService.getCategories(),
        productService.getHeroBanners(),
      ]);
      setProducts(prods);
      setCategories(cats);
      setBanners(ban);
    } catch (e) {
      console.warn('Home data load failed', e);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadHomeData();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadHomeData();
  };

  const handleProductPress = (product: Product) => {
    navigation.navigate('ProductDetails', {
      productId: product.id,
      initialProduct: product,
    });
  };

  const handleCategoryPress = (category: Category) => {
    navigation.navigate('MainTabs', {
      screen: 'ExploreTab',
      params: { categorySlug: category.slug },
    });
  };

  // Curated product slices
  const mangoFestProducts = products.filter((p) => p.isMangoFest || p.category === 'mangoes');
  const featuredProducts = products.filter((p) => p.isFeatured);
  const newArrivals = products.filter((p) => p.isNewArrival);
  const farmToHome = products.filter((p) => p.category === 'farm_produce' || p.category === 'fruits');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      {/* Header with location, notifications and cart badge */}
      <AppHeader
        showLocation
        onLocationPress={() => navigation.navigate('AddressList', { selectMode: true })}
        onNotificationPress={() => navigation.navigate('Notifications')}
        onCartPress={() => navigation.navigate('MainTabs', { screen: 'CartTab' })}
      />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} />
        }
      >
        {/* Prominent Search Bar (Navigates to dedicated Search screen) */}
        <SearchBar
          isTouchableOnly
          onPress={() => navigation.navigate('Search', {})}
        />

        {/* 1. Hero Campaign Banner */}
        {banners.length > 0 && (
          <PromotionalBanner
            banner={banners[0]}
            onPress={() => {
              if (banners[0].targetCategory === 'qr') {
                navigation.navigate('QRScanner');
              } else {
                navigation.navigate('MainTabs', {
                  screen: 'ExploreTab',
                  params: { categorySlug: banners[0].targetCategory || 'mangoes' },
                });
              }
            }}
          />
        )}

        {/* 2. Mango Season / Mango Fest Feature */}
        <View style={styles.mangoFestContainer}>
          <View style={styles.mangoFestHeader}>
            <View style={styles.festIconTitle}>
              <View style={styles.sunIcon}>
                <Ionicons name="sunny" size={18} color={colors.primaryDark} />
              </View>
              <View>
                <Text style={styles.mangoFestTitle}>Mango Fest 2026</Text>
                <Text style={styles.mangoFestSubtitle}>
                  Carbide-free, tree-ripened royal varieties
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() =>
                navigation.navigate('MainTabs', {
                  screen: 'ExploreTab',
                  params: { categorySlug: 'mangoes' },
                })
              }
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.festActionText}>View All →</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.horizontalList}
          >
            {mangoFestProducts.map((product) => (
              <View key={product.id} style={styles.horizontalCardWrap}>
                <ProductCard
                  product={product}
                  onPress={() => handleProductPress(product)}
                  width={170}
                />
              </View>
            ))}
          </ScrollView>
        </View>

        {/* 3. Shop by Category */}
        <SectionHeader
          title="Shop by Category"
          subtitle="Explore seasonal harvest by classification"
          actionText="See All"
          onActionPress={() =>
            navigation.navigate('MainTabs', {
              screen: 'ExploreTab',
              params: {},
            })
          }
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {categories.map((cat) => (
            <CategoryTile
              key={cat.id}
              category={cat}
              onPress={() => handleCategoryPress(cat)}
            />
          ))}
        </ScrollView>

        {/* 4. Popular Mango Varieties */}
        <SectionHeader
          title="Popular Mango Varieties"
          subtitle="Banginapalli, Himayat, Kesar & Rasalu"
          accentIcon="ribbon"
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {mangoFestProducts.slice(0, 4).map((product) => (
            <View key={product.id} style={styles.horizontalCardWrap}>
              <ProductCard
                product={product}
                onPress={() => handleProductPress(product)}
                width={170}
              />
            </View>
          ))}
        </ScrollView>

        {/* 5. Direct Farm-to-Home Fresh Picks */}
        <SectionHeader
          title="Fresh from the Farm"
          subtitle="Harvested at dawn and dispatched same day"
          accentIcon="leaf"
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
        >
          {products.slice(5, 10).map((product) => (
            <View key={product.id} style={styles.horizontalCardWrap}>
              <ProductCard
                product={product}
                onPress={() => handleProductPress(product)}
                width={170}
              />
            </View>
          ))}
        </ScrollView>

        {/* 6. Featured Produce Grid */}
        <SectionHeader
          title="Featured Produce"
          subtitle="Curated highest-rated agricultural selections"
          accentIcon="star"
        />
        <View style={styles.featuredGrid}>
          {featuredProducts.slice(0, 4).map((product) => (
            <View key={product.id} style={styles.gridColumn}>
              <ProductCard
                product={product}
                onPress={() => handleProductPress(product)}
              />
            </View>
          ))}
        </View>

        {/* 7. New Arrivals */}
        {newArrivals.length > 0 && (
          <>
            <SectionHeader
              title="New Harvest Arrivals"
              subtitle="Recently onboarded batches and orchard harvests"
              accentIcon="sparkles"
            />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalList}
            >
              {newArrivals.map((product) => (
                <View key={product.id} style={styles.horizontalCardWrap}>
                  <ProductCard
                    product={product}
                    onPress={() => handleProductPress(product)}
                    width={170}
                  />
                </View>
              ))}
            </ScrollView>
          </>
        )}

        {/* 8. QR Traceability Feature Banner */}
        <View style={styles.traceabilityCard}>
          <View style={styles.traceLeft}>
            <View style={styles.traceBadge}>
              <Ionicons name="qr-code-outline" size={16} color={colors.primaryDark} />
              <Text style={styles.traceBadgeText}>100% TRACEABLE</Text>
            </View>
            <Text style={styles.traceTitle}>Verify Your Produce Origin</Text>
            <Text style={styles.traceDesc}>
              Scan the QR code printed on your K2C produce box to view the orchard grower, harvesting timestamp, and lab maturity check.
            </Text>
            <TouchableOpacity
              style={styles.traceButton}
              onPress={() => navigation.navigate('QRScanner')}
              activeOpacity={0.85}
            >
              <Text style={styles.traceButtonText}>Scan Produce QR</Text>
              <Ionicons name="scan" size={16} color={colors.surface} />
            </TouchableOpacity>
          </View>
        </View>

        {/* 9. Brand Storytelling Section */}
        <View style={styles.storyCard}>
          <View style={styles.storyHeader}>
            <View style={styles.storyIcon}>
              <Ionicons name="heart" size={18} color={colors.mangoGolden} />
            </View>
            <Text style={styles.storySub}>Our Farming Philosophy</Text>
          </View>
          <Text style={styles.storyTitle}>
            From the people who grow it, to the people who enjoy it.
          </Text>
          <Text style={styles.storyDesc}>
            K2C is bringing farmers, fresh produce and customers closer through a more connected agricultural journey. Every order supports rural livelihoods while delivering unadulterated freshness to your doorstep.
          </Text>

          <View style={styles.storyPillRow}>
            <View style={styles.storyPill}>
              <Text style={styles.storyPillText}>🌾 Direct Farmer Sourcing</Text>
            </View>
            <View style={styles.storyPill}>
              <Text style={styles.storyPillText}>🍃 100% Carbide Free</Text>
            </View>
            <View style={styles.storyPill}>
              <Text style={styles.storyPillText}>📦 Minimal Transit Times</Text>
            </View>
          </View>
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
    paddingBottom: spacing.xxxl,
  },
  mangoFestContainer: {
    backgroundColor: '#FFFDF5',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#FEF3C7',
    paddingVertical: spacing.lg,
    marginVertical: spacing.md,
  },
  mangoFestHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
  },
  festIconTitle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  sunIcon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.mangoLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mangoFestTitle: {
    ...typography.h3,
    color: colors.primaryDark,
  },
  mangoFestSubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  festActionText: {
    ...typography.buttonSmall,
    color: colors.primary,
    fontWeight: '700',
  },
  horizontalList: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  horizontalCardWrap: {
    marginRight: spacing.sm,
  },
  categoriesScroll: {
    paddingHorizontal: spacing.lg,
  },
  featuredGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  gridColumn: {
    width: '48.5%',
    marginBottom: spacing.sm,
  },
  traceabilityCard: {
    marginHorizontal: spacing.lg,
    marginVertical: spacing.xl,
    backgroundColor: colors.primaryDark,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    ...shadows.card,
  },
  traceLeft: {},
  traceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.mangoGolden,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
    borderRadius: 4,
    alignSelf: 'flex-start',
    marginBottom: spacing.sm,
  },
  traceBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.primaryDark,
    letterSpacing: 0.6,
  },
  traceTitle: {
    ...typography.h3,
    color: colors.surface,
    marginBottom: spacing.xs,
  },
  traceDesc: {
    ...typography.bodySmall,
    color: 'rgba(255, 255, 255, 0.85)',
    lineHeight: 18,
    marginBottom: spacing.lg,
  },
  traceButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.freshGreen,
    paddingHorizontal: spacing.lg,
    paddingVertical: 10,
    borderRadius: borderRadius.md,
    alignSelf: 'flex-start',
  },
  traceButtonText: {
    ...typography.buttonSmall,
    color: colors.surface,
  },
  storyCard: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.sm,
    marginBottom: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.borderLight,
    ...shadows.subtle,
  },
  storyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: spacing.xs,
  },
  storyIcon: {
    padding: 2,
  },
  storySub: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    fontWeight: '700',
  },
  storyTitle: {
    ...typography.h3,
    color: colors.primaryDark,
    marginBottom: spacing.sm,
  },
  storyDesc: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  storyPillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  storyPill: {
    backgroundColor: colors.background,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  storyPillText: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
