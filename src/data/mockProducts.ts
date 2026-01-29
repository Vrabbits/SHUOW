import { Product, CarouselItem } from '@/types/product';

/**
 * Mock 商品資料
 */
export const mockProducts: Product[] = [
    {
        id: 'prod-001',
        name: '蕾絲花邊無鋼圈內衣',
        brand: 'Wacoal',
        category: 'tops',
        price: 680,
        originalPrice: 1580,
        condition: 'like-new',
        size: '75B',
        color: '裸粉色',
        description: '華歌爾經典款蕾絲內衣，柔軟舒適，僅試穿過一次。',
        images: ['https://images.unsplash.com/photo-1617331140180-e8262094733a?w=400&h=400&fit=crop'],
        isFeatured: true,
        createdAt: '2026-01-28T10:00:00Z',
    },
    {
        id: 'prod-002',
        name: '法式三角杯薄款內衣',
        brand: 'Triumph',
        category: 'tops',
        price: 520,
        originalPrice: 1280,
        condition: 'good',
        size: '70A',
        color: '象牙白',
        description: '黛安芬法式優雅款，透氣薄款設計，適合夏季穿著。',
        images: ['https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=400&h=400&fit=crop'],
        isFeatured: true,
        createdAt: '2026-01-27T14:30:00Z',
    },
    {
        id: 'prod-003',
        name: '無痕運動內衣',
        brand: 'Uniqlo',
        category: 'tops',
        price: 280,
        originalPrice: 590,
        condition: 'good',
        size: 'M',
        color: '淺灰色',
        description: 'UNIQLO 無縫運動內衣，舒適貼合，適合日常運動。',
        images: ['https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=400&h=400&fit=crop'],
        isFeatured: false,
        createdAt: '2026-01-26T09:15:00Z',
    },
    {
        id: 'prod-004',
        name: '高腰蕾絲內褲套組',
        brand: 'La Perla',
        category: 'bottoms',
        price: 450,
        originalPrice: 980,
        condition: 'new',
        size: 'M',
        color: '黑色',
        description: 'La Perla 高腰蕾絲內褲三件組，全新未拆封。',
        images: ['https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=400&h=400&fit=crop'],
        isFeatured: true,
        createdAt: '2026-01-25T16:45:00Z',
    },
    {
        id: 'prod-005',
        name: '純棉透氣內褲',
        brand: 'Pierre Cardin',
        category: 'bottoms',
        price: 180,
        originalPrice: 380,
        condition: 'like-new',
        size: 'S',
        color: '粉紅色',
        description: '皮爾卡登純棉內褲，親膚透氣，僅水洗過一次。',
        images: ['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop'],
        isFeatured: false,
        createdAt: '2026-01-24T11:20:00Z',
    },
    {
        id: 'prod-006',
        name: '絲質聚攏型內衣',
        brand: 'Aubade',
        category: 'tops',
        price: 890,
        originalPrice: 2200,
        condition: 'like-new',
        size: '80C',
        color: '酒紅色',
        description: '法國 Aubade 絲質內衣，精緻刺繡，高質感呈現。',
        images: ['https://images.unsplash.com/photo-1617331140180-e8262094733a?w=400&h=400&fit=crop'],
        isFeatured: true,
        createdAt: '2026-01-23T08:00:00Z',
    },
    {
        id: 'prod-007',
        name: '無痕中腰內褲',
        brand: 'Calvin Klein',
        category: 'bottoms',
        price: 320,
        originalPrice: 650,
        condition: 'good',
        size: 'L',
        color: '膚色',
        description: 'CK 經典無痕款，雷射切邊，穿著無束縛感。',
        images: ['https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=400&h=400&fit=crop'],
        isFeatured: false,
        createdAt: '2026-01-22T15:30:00Z',
    },
    {
        id: 'prod-008',
        name: '蕾絲丁字褲',
        brand: 'Agent Provocateur',
        category: 'bottoms',
        price: 580,
        originalPrice: 1500,
        condition: 'new',
        size: 'S',
        color: '黑色',
        description: 'AP 經典蕾絲款，全新附吊牌，精緻禮盒包裝。',
        images: ['https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop'],
        isFeatured: false,
        createdAt: '2026-01-21T12:00:00Z',
    },
];

/**
 * Mock 輪播資料
 */
export const mockCarouselItems: CarouselItem[] = [
    {
        id: 'carousel-001',
        productId: 'prod-001',
        title: '本週精選',
        subtitle: 'Wacoal 蕾絲花邊無鋼圈內衣',
        image: 'https://images.unsplash.com/photo-1617331140180-e8262094733a?w=1200&h=600&fit=crop',
        linkUrl: '/products/prod-001',
    },
    {
        id: 'carousel-002',
        productId: 'prod-006',
        title: '法國精品',
        subtitle: 'Aubade 絲質聚攏型內衣',
        image: 'https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=1200&h=600&fit=crop',
        linkUrl: '/products/prod-006',
    },
    {
        id: 'carousel-003',
        productId: 'prod-004',
        title: '新品上架',
        subtitle: 'La Perla 高腰蕾絲內褲套組',
        image: 'https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=1200&h=600&fit=crop',
        linkUrl: '/products/prod-004',
    },
];

/**
 * 依分類取得商品
 */
export const getProductsByCategory = (category?: 'tops' | 'bottoms' | 'all'): Product[] => {
    if (!category || category === 'all') {
        return mockProducts;
    }
    return mockProducts.filter(product => product.category === category);
};

/**
 * 取得精選商品
 */
export const getFeaturedProducts = (): Product[] => {
    return mockProducts.filter(product => product.isFeatured);
};

/**
 * 依 ID 取得商品
 */
export const getProductById = (id: string): Product | undefined => {
    return mockProducts.find(product => product.id === id);
};
