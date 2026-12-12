import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { Product, PackOption } from '../types/product';
import { productService } from '../services/productService';
import { useCart } from '../store/CartContext';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { shadows } from '../theme/shadows';
import { PriceDisplay } from '../components/common/PriceDisplay';
import { QuantitySelector } from '../components/common/QuantitySelector';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { TraceabilityBadge } from '../components/product/TraceabilityBadge';
import { LoadingState } from '../components/common/LoadingState';

const { width } = Dimensions.get('window');

type Props = NativeStackScreenProps<RootStackParamList, 'ProductDetails'>;

export const ProductDetailsScreen: React.FC<Props> = ({ navigation, route }) => {
  const { productId, initialProduct } = route.params;
  const [product, setProduct] = useState<Product | null>(initialProduct || null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedPack, setSelectedPack] = useState<PackOption | undefined>(
    initialProduct?.packSizes?.[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(!initialProduct);

  const { addToCart, itemCount } = useCart();

  useEffect(() => {
    const fetchFullDetails = async () => {
      try {
        const found = await productService.getProductById(productId);
        if (found) {
          setProduct(found);
          if (found.packSizes && found.packSizes.length > 0 && !selectedPack) {
            setSelectedPack(found.packSizes[0]);
          }
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchFullDetails();
  }, [productId]);

  if (isLoading || !product) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <LoadingState message="Loading produce details..." />
      </SafeAreaView>
    );
  }

  const effectivePrice = selectedPack
    ? selectedPack.offerPrice || selectedPack.price
    : product.offerPrice || product.price;

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedPack);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedPack);
    navigation.navigate('Checkout');
  };

  const images = product.images.length > 0 ? product.images : ['https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=800&q=80'];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="rgba(0,0,0,0.4)" translucent />

      {/* Floating Top Nav Bar */}
      <View style={styles.floatingTopBar}>
        <TouchableOpacity
          style={styles.iconCircle}
          onPress={() => navigation.goBack()}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={22} color={colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.topRightIcons}>
          <TouchableOpacity
            style={styles.iconCircle}
            onPress={() => navigation.navigate('QRScanner')}
          >
            <Ionicons name="qr-code-outline" size={20} color={colors.primary} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.cartIconCircle}
            onPress={() => navigation.navigate('MainTabs', { screen: 'CartTab' })}
          >
            <Ionicons name="basket-outline" size={20} color={colors.surface} />
            {itemCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{itemCount > 9 ? '9+' : itemCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Large Edge-to-Edge Image Gallery */}
        <View style={styles.galleryContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={(e) => {
              const slide = Math.round(e.nativeEvent.contentOffset.x / width);
              setActiveImageIndex(slide);
            }}
            scrollEventThrottle={16}
          >
            {images.map((imgUri, idx) => (
              <Image
                key={`img_${idx}`}
                source={{ uri: imgUri }}
                style={styles.galleryImage}
                resizeMode="cover"
              />
            ))}
          </ScrollView>

          {/* Pagination Indicators */}
          {images.length > 1 && (
            <View style={styles.paginationRow}>
              {images.map((_, idx) => (
                <View
                  key={`dot_${idx}`}
                  style={[
                    styles.pageDot,
                    activeImageIndex === idx && styles.pageDotActive,
                  ]}
                />
              ))}
            </View>
          )}

          {product.isSeasonal && (
            <View style={styles.seasonBanner}>
              <Text style={styles.seasonBannerText}>SEASONAL HARVEST</Text>
            </View>
          )}
        </View>

        {/* Product Details Section */}
        <View style={styles.detailsContainer}>
          <Text style={styles.varietyLabel}>{product.variety}</Text>
          <Text style={styles.productTitle}>{product.name}</Text>

          {/* Rating & Availability Row */}
          <View style={styles.metaRow}>
            {product.rating && (
              <View style={styles.ratingPill}>
                <Ionicons name="star" size={13} color={colors.mangoGolden} />
                <Text style={styles.ratingText}>
                  {product.rating.toFixed(1)} ({product.reviewCount || 0} reviews)
                </Text>
              </View>
            )}

            <View
              style={[
                styles.stockPill,
                product.inStock ? styles.stockPillIn : styles.stockPillOut,
              ]}
            >
              <Text
                style={[
                  styles.stockText,
                  product.inStock ? styles.stockTextIn : styles.stockTextOut,
                ]}
              >
                {product.inStock ? 'In Stock & Fresh' : 'Harvested Out'}
              </Text>
            </View>
          </View>

          {/* Pricing Row */}
          <View style={styles.priceRow}>
            <PriceDisplay
              price={selectedPack ? selectedPack.price : product.price}
              offerPrice={selectedPack ? selectedPack.offerPrice : product.offerPrice}
              size="large"
              unit={selectedPack ? selectedPack.label : product.unit}
            />
          </View>

          {/* Pack / Weight Size Selection */}
          {product.packSizes && product.packSizes.length > 0 && (
            <View style={styles.packsSection}>
              <Text style={styles.sectionHeading}>Select Pack Size</Text>
              <View style={styles.packOptionsRow}>
                {product.packSizes.map((pack) => {
                  const isSelected = selectedPack?.id === pack.id;
                  const priceToDisplay = pack.offerPrice || pack.price;

                  return (
                    <TouchableOpacity
                      key={pack.id}
                      style={[styles.packCard, isSelected && styles.packCardSelected]}
                      onPress={() => setSelectedPack(pack)}
                      activeOpacity={0.85}
                    >
                      <Text
                        style={[styles.packLabel, isSelected && styles.packLabelSelected]}
                      >
                        {pack.label}
                      </Text>
                      <Text
                        style={[styles.packPrice, isSelected && styles.packPriceSelected]}
                      >
                        ₹{priceToDisplay}
                      </Text>
                      {pack.offerPrice && (
                        <Text style={styles.packOriginal}>₹{pack.price}</Text>
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          )}

          {/* Description */}
          <View style={styles.infoBlock}>
            <Text style={styles.sectionHeading}>Harvest Description</Text>
            <Text style={styles.descriptionText}>{product.description}</Text>
          </View>

          {/* Nutritional Highlights */}
          {product.nutritionalHighlights && product.nutritionalHighlights.length > 0 && (
            <View style={styles.highlightsWrap}>
              {product.nutritionalHighlights.map((hl, i) => (
                <View key={`hl_${i}`} style={styles.highlightPill}>
                  <Ionicons name="sparkles" size={12} color={colors.freshGreen} />
                  <Text style={styles.highlightText}>{hl}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Verified Traceability Journey */}
          {product.origin && (
            <View style={styles.traceSection}>
              <Text style={styles.sectionHeading}>Know its journey</Text>
              <TraceabilityBadge origin={product.origin} />
            </View>
          )}

          {/* Storage & Ripening Guide */}
          {product.storageInfo && (
            <View style={styles.guideCard}>
              <View style={styles.guideIconRow}>
                <Ionicons name="bulb-outline" size={18} color={colors.mangoGolden} />
                <Text style={styles.guideHeading}>Ripening & Storage Guide</Text>
              </View>
              <Text style={styles.guideText}>{product.storageInfo}</Text>
            </View>
          )}

          {/* Return & Quality Policy */}
          <View style={styles.policyRow}>
            <Ionicons name="shield-checkmark-outline" size={20} color={colors.leafGreen} />
            <View style={styles.policyTextWrap}>
              <Text style={styles.policyTitle}>K2C Farm Quality Guarantee</Text>
              <Text style={styles.policyDesc}>
                {product.returnPolicy || '100% natural produce guarantee. Instant replacement or refund if quality is compromised during transit.'}
              </Text>
            </View>
          </View>

          {/* Delivery Estimate */}
          {product.deliveryEstimate && (
            <View style={styles.policyRow}>
              <Ionicons name="time-outline" size={20} color={colors.primary} />
              <View style={styles.policyTextWrap}>
                <Text style={styles.policyTitle}>Dispatch & Delivery</Text>
                <Text style={styles.policyDesc}>{product.deliveryEstimate}</Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Sticky Bottom Purchase Bar */}
      <View style={styles.bottomBar}>
        <View style={styles.qtyContainer}>
          <QuantitySelector
            quantity={quantity}
            onIncrement={() => setQuantity((q) => q + 1)}
            onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
            min={1}
            size="medium"
          />
        </View>

        <View style={styles.actionButtonsRow}>
          <TouchableOpacity
            style={[styles.addToCartBtn, !product.inStock && styles.btnDisabled]}
            onPress={handleAddToCart}
            disabled={!product.inStock}
            activeOpacity={0.85}
          >
            <Ionicons name="basket-outline" size={18} color={colors.primary} />
            <Text style={styles.addToCartText}>Add to Basket</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.buyNowBtn, !product.inStock && styles.btnDisabled]}
            onPress={handleBuyNow}
            disabled={!product.inStock}
            activeOpacity={0.85}
          >
            <Text style={styles.buyNowText}>Buy Now</Text>
          </TouchableOpacity>
        </View>
      </View>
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
    paddingBottom: 110,
  },
  floatingTopBar: {
    position: 'absolute',
    top: 40,
    left: spacing.lg,
    right: spacing.lg,
    zIndex: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  topRightIcons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.subtle,
  },
  cartIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    ...shadows.subtle,
  },
  badge: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: colors.mangoGolden,
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  badgeText: {
    color: colors.primaryDark,
    fontSize: 10,
    fontWeight: '800',
  },
  galleryContainer: {
    width: width,
    height: width * 0.9,
    position: 'relative',
    backgroundColor: colors.surfaceSubtle,
  },
  galleryImage: {
    width: width,
    height: width * 0.9,
  },
  paginationRow: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
  },
  pageDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  pageDotActive: {
    width: 18,
    backgroundColor: colors.surface,
  },
  seasonBanner: {
    position: 'absolute',
    bottom: 12,
    left: spacing.lg,
    backgroundColor: colors.mangoGolden,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  seasonBannerText: {
    fontSize: 10,
    fontWeight: '800',
    color: colors.primaryDark,
    letterSpacing: 0.6,
  },
  detailsContainer: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    marginTop: -20,
    padding: spacing.xl,
    ...shadows.card,
  },
  varietyLabel: {
    ...typography.caption,
    color: colors.leafGreen,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  productTitle: {
    ...typography.h2,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  ratingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.background,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  stockPill: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  stockPillIn: {
    backgroundColor: colors.mintGreen,
  },
  stockPillOut: {
    backgroundColor: colors.dangerLight,
  },
  stockText: {
    fontSize: 12,
    fontWeight: '600',
  },
  stockTextIn: {
    color: colors.freshGreen,
  },
  stockTextOut: {
    color: colors.danger,
  },
  priceRow: {
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  packsSection: {
    marginBottom: spacing.lg,
  },
  sectionHeading: {
    ...typography.h4,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  packOptionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  packCard: {
    paddingHorizontal: spacing.md,
    paddingVertical: 10,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
  },
  packCardSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.mintGreen,
  },
  packLabel: {
    ...typography.bodySmall,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  packLabelSelected: {
    color: colors.primaryDark,
    fontWeight: '700',
  },
  packPrice: {
    ...typography.buttonSmall,
    color: colors.textPrimary,
    marginTop: 2,
  },
  packPriceSelected: {
    color: colors.primaryDark,
    fontWeight: '800',
  },
  packOriginal: {
    fontSize: 10,
    color: colors.textMuted,
    textDecorationLine: 'line-through',
  },
  infoBlock: {
    marginBottom: spacing.lg,
  },
  descriptionText: {
    ...typography.bodyMedium,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  highlightsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.lg,
  },
  highlightPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.mintGreen,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  highlightText: {
    fontSize: 11,
    color: colors.primaryDark,
    fontWeight: '600',
  },
  traceSection: {
    marginBottom: spacing.lg,
  },
  guideCard: {
    backgroundColor: '#FFFDF5',
    borderWidth: 1,
    borderColor: '#FEF3C7',
    borderRadius: borderRadius.md,
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  guideIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  guideHeading: {
    ...typography.buttonSmall,
    color: colors.textOnMango,
    fontWeight: '700',
  },
  guideText: {
    ...typography.bodySmall,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  policyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  policyTextWrap: {
    flex: 1,
  },
  policyTitle: {
    ...typography.buttonSmall,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  policyDesc: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
    lineHeight: 16,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    ...shadows.medium,
  },
  qtyContainer: {},
  actionButtonsRow: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.sm,
  },
  addToCartBtn: {
    flex: 1,
    height: 48,
    borderRadius: borderRadius.md,
    borderWidth: 1.5,
    borderColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.surface,
  },
  addToCartText: {
    ...typography.buttonSmall,
    color: colors.primary,
    fontWeight: '700',
  },
  buyNowBtn: {
    flex: 1,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buyNowText: {
    ...typography.buttonSmall,
    color: colors.surface,
    fontWeight: '700',
  },
  btnDisabled: {
    opacity: 0.4,
  },
});
