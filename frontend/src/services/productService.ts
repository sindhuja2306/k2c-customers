import { APP_CONFIG } from '../constants/config';
import { Product, Category, HeroCampaignBanner } from '../types/product';
import { mockProducts } from '../data/mockProducts';
import { mockCategories } from '../data/mockCategories';
import { mockHeroBanners } from '../data/mockBanners';
import { apiClient } from './apiClient';

export interface ProductFilterOptions {
  categorySlug?: string;
  variety?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sortBy?: 'price_asc' | 'price_desc' | 'newest' | 'popular';
}

class ProductService {
  async getProducts(filters?: ProductFilterOptions): Promise<Product[]> {
    if (APP_CONFIG.useMockMode) {
      await new Promise((r) => setTimeout(r, 300));
      let results = [...mockProducts];

      if (filters?.categorySlug && filters.categorySlug !== 'all') {
        results = results.filter((p) => p.category === filters.categorySlug);
      }
      if (filters?.variety) {
        results = results.filter((p) =>
          p.variety.toLowerCase().includes(filters.variety!.toLowerCase())
        );
      }
      if (filters?.minPrice !== undefined) {
        results = results.filter((p) => (p.offerPrice || p.price) >= filters.minPrice!);
      }
      if (filters?.maxPrice !== undefined) {
        results = results.filter((p) => (p.offerPrice || p.price) <= filters.maxPrice!);
      }
      if (filters?.inStockOnly) {
        results = results.filter((p) => p.inStock);
      }

      if (filters?.sortBy === 'price_asc') {
        results.sort((a, b) => (a.offerPrice || a.price) - (b.offerPrice || b.price));
      } else if (filters?.sortBy === 'price_desc') {
        results.sort((a, b) => (b.offerPrice || b.price) - (a.offerPrice || a.price));
      } else if (filters?.sortBy === 'popular') {
        results.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
      } else if (filters?.sortBy === 'newest') {
        results.sort((a, b) => ((b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0)));
      }

      return results;
    }

    try {
      const response = await apiClient.get<Product[]>('/products', { params: filters });
      return response.data;
    } catch (e) {
      // Fallback
      return mockProducts;
    }
  }

  async getProductById(id: string): Promise<Product | null> {
    if (APP_CONFIG.useMockMode) {
      await new Promise((r) => setTimeout(r, 200));
      const found = mockProducts.find((p) => p.id === id);
      return found || null;
    }

    try {
      const response = await apiClient.get<Product>(`/products/${id}`);
      return response.data;
    } catch (e) {
      const found = mockProducts.find((p) => p.id === id);
      return found || null;
    }
  }

  async searchProducts(query: string, categorySlug?: string): Promise<Product[]> {
    if (APP_CONFIG.useMockMode) {
      await new Promise((r) => setTimeout(r, 250));
      const q = query.trim().toLowerCase();
      if (!q) return mockProducts;

      return mockProducts.filter((p) => {
        const matchesCategory = !categorySlug || categorySlug === 'all' || p.category === categorySlug;
        const matchesText =
          p.name.toLowerCase().includes(q) ||
          p.variety.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        return matchesCategory && matchesText;
      });
    }

    try {
      const response = await apiClient.get<Product[]>('/products/search', {
        params: { q: query, category: categorySlug },
      });
      return response.data;
    } catch (e) {
      return mockProducts.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
    }
  }

  async getCategories(): Promise<Category[]> {
    if (APP_CONFIG.useMockMode) {
      return mockCategories;
    }
    try {
      const response = await apiClient.get<Category[]>('/categories');
      return response.data;
    } catch (e) {
      return mockCategories;
    }
  }

  async getHeroBanners(): Promise<HeroCampaignBanner[]> {
    return mockHeroBanners;
  }
}

export const productService = new ProductService();
