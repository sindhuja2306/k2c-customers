import { Category } from '../types/product';

export const mockCategories: Category[] = [
  {
    id: 'cat-mangoes',
    name: 'Mangoes',
    slug: 'mangoes',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80',
    description: 'Carbide-free, tree-matured heritage mangoes',
    itemCount: 5,
  },
  {
    id: 'cat-fruits',
    name: 'Fresh Fruits',
    slug: 'fruits',
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=400&q=80',
    description: 'Orchard-fresh seasonal harvest fruits',
    itemCount: 3,
  },
  {
    id: 'cat-vegetables',
    name: 'Vegetables',
    slug: 'vegetables',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=400&q=80',
    description: 'Vine-ripened, naturally grown daily greens & veggies',
    itemCount: 2,
  },
  {
    id: 'cat-farm-produce',
    name: 'Farm Produce',
    slug: 'farm_produce',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=400&q=80',
    description: 'Cold pressed oils, forest honey, and pantry essentials',
    itemCount: 2,
  },
];
