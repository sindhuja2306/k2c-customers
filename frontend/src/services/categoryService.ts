import { Category } from '../types/product';
import { mockCategories } from '../data/mockCategories';
import { APP_CONFIG } from '../constants/config';
import { apiClient } from './apiClient';

class CategoryService {
  async getAll(): Promise<Category[]> {
    if (APP_CONFIG.useMockMode) {
      return mockCategories;
    }
    try {
      const res = await apiClient.get<Category[]>('/categories');
      return res.data;
    } catch {
      return mockCategories;
    }
  }

  async getBySlug(slug: string): Promise<Category | null> {
    const list = await this.getAll();
    return list.find((c) => c.slug === slug) || null;
  }
}

export const categoryService = new CategoryService();
