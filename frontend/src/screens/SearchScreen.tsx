import React, { useState, useEffect } from 'react';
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
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { Product } from '../types/product';
import { productService } from '../services/productService';
import { storageService } from '../services/storageService';
import { colors } from '../theme/colors';
import { typography } from '../theme/typography';
import { spacing, borderRadius } from '../theme/spacing';
import { SearchBar } from '../components/common/SearchBar';
import { ProductGrid } from '../components/product/ProductGrid';
import { EmptyState } from '../components/common/EmptyState';
import { LoadingState } from '../components/common/LoadingState';

type Props = NativeStackScreenProps<RootStackParamList, 'Search'>;

const POPULAR_SEARCH_TAGS = [
  'Banginapalli Mangoes',
  'Himayat',
  'Kesar',
  'Tender Coconut',
  'Pomegranate',
  'Cold Pressed Oil',
  'Forest Honey',
  'Organic Greens',
];

const RECENT_SEARCHES_KEY = 'k2c_customer_recent_searches';

export const SearchScreen: React.FC<Props> = ({ navigation, route }) => {
  const [query, setQuery] = useState(route.params?.initialQuery || '');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [results, setResults] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const loadRecent = async () => {
      const stored = await storageService.getItem<string[]>(RECENT_SEARCHES_KEY);
      if (stored) setRecentSearches(stored);
    };
    loadRecent();
  }, []);

  const performSearch = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      setResults([]);
      setHasSearched(false);
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    try {
      const prods = await productService.searchProducts(trimmed);
      setResults(prods);

      // Save to recent searches
      setRecentSearches((prev) => {
        const updated = [trimmed, ...prev.filter((item) => item.toLowerCase() !== trimmed.toLowerCase())].slice(
          0,
          8
        );
        storageService.setItem(RECENT_SEARCHES_KEY, updated);
        return updated;
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleQueryChange = (text: string) => {
    setQuery(text);
    if (!text.trim()) {
      setResults([]);
      setHasSearched(false);
    } else {
      performSearch(text);
    }
  };

  const handleClearRecent = async () => {
    setRecentSearches([]);
    await storageService.removeItem(RECENT_SEARCHES_KEY);
  };

  const handleSelectTag = (tag: string) => {
    setQuery(tag);
    performSearch(tag);
  };

  const handleProductPress = (product: Product) => {
    navigation.navigate('ProductDetails', {
      productId: product.id,
      initialProduct: product,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.surface} />

      {/* Search Header Row */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.searchBarWrapper}>
          <SearchBar
            value={query}
            onChangeText={handleQueryChange}
            onClear={() => handleQueryChange('')}
            autoFocus
            placeholder="Search Banginapalli, organic fruits..."
          />
        </View>
      </View>

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {isLoading ? (
          <LoadingState message="Searching farm catalogue..." />
        ) : hasSearched && query.trim().length > 0 ? (
          results.length === 0 ? (
            <EmptyState
              icon="search-outline"
              title="We couldn't find that."
              description="Try searching another farm product, variety name (e.g. Banginapalli, Kesar) or category."
            />
          ) : (
            <View>
              <Text style={styles.resultsHeader}>
                Found {results.length} {results.length === 1 ? 'match' : 'matches'} for "{query}"
              </Text>
              <ProductGrid products={results} onProductPress={handleProductPress} />
            </View>
          )
        ) : (
          <View style={styles.suggestionsContainer}>
            {/* Recent Searches */}
            {recentSearches.length > 0 && (
              <View style={styles.section}>
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>Recent Searches</Text>
                  <TouchableOpacity onPress={handleClearRecent}>
                    <Text style={styles.clearText}>Clear</Text>
                  </TouchableOpacity>
                </View>
                <View style={styles.tagWrap}>
                  {recentSearches.map((item, idx) => (
                    <TouchableOpacity
                      key={`recent_${idx}`}
                      style={styles.tagPill}
                      onPress={() => handleSelectTag(item)}
                    >
                      <Ionicons name="time-outline" size={14} color={colors.textMuted} />
                      <Text style={styles.tagText}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}

            {/* Popular Searches */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Popular Searches</Text>
              </View>
              <View style={styles.tagWrap}>
                {POPULAR_SEARCH_TAGS.map((tag, idx) => (
                  <TouchableOpacity
                    key={`pop_${idx}`}
                    style={[styles.tagPill, styles.popularTagPill]}
                    onPress={() => handleSelectTag(tag)}
                  >
                    <Ionicons name="trending-up" size={14} color={colors.mangoGolden} />
                    <Text style={styles.popularTagText}>{tag}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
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
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: spacing.md,
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.borderLight,
  },
  backBtn: {
    padding: spacing.xs,
  },
  searchBarWrapper: {
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    paddingVertical: spacing.md,
    paddingBottom: spacing.xxxl,
  },
  resultsHeader: {
    ...typography.caption,
    color: colors.textSecondary,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.md,
    fontWeight: '600',
  },
  suggestionsContainer: {
    paddingHorizontal: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    ...typography.h4,
    color: colors.textPrimary,
  },
  clearText: {
    ...typography.caption,
    color: colors.danger,
    fontWeight: '600',
  },
  tagWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  tagPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: 8,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tagText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
  },
  popularTagPill: {
    backgroundColor: colors.mangoMuted,
    borderColor: '#FDE68A',
  },
  popularTagText: {
    ...typography.bodySmall,
    color: colors.textPrimary,
    fontWeight: '500',
  },
});
