import { HeroCampaignBanner } from '../types/product';

export const mockHeroBanners: HeroCampaignBanner[] = [
  {
    id: 'banner-mango-fest',
    title: 'A little sunshine, delivered.',
    subtitle: 'Fresh mangoes and farm produce, brought closer to you.',
    tag: 'SEASON HIGHLIGHT',
    ctaText: 'Explore mangoes →',
    targetCategory: 'mangoes',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#E5A100',
  },
  {
    id: 'banner-traceability',
    title: 'Know What You Bring Home',
    subtitle: 'Every box is linked to its grower, orchard, and harvest date.',
    tag: '100% TRACEABLE',
    ctaText: 'Scan Produce QR →',
    targetCategory: 'qr',
    image: 'https://images.unsplash.com/photo-1605027990121-cbae9e0642df?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#2E7D32',
  },
  {
    id: 'banner-farm-fresh',
    title: 'Cold-Pressed & Forest Raw',
    subtitle: 'Pure oils & wild forest honey from sustainable rural co-ops.',
    tag: 'DIRECT FROM SOURCE',
    ctaText: 'Shop Pantry →',
    targetCategory: 'farm_produce',
    image: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1000&q=80',
    accentColor: '#1A4329',
  },
];
