/**
 * 商品資料服務層
 * 統一從 Medusa 取得資料，若失敗則使用 Mock 資料作為 Fallback
 */

import { Product, CarouselItem } from '@/types/product';
import {
    getMedusaProducts,
    getMedusaProduct,
    MedusaProduct,
    getMedusaProductPrice,
    getMedusaProductImages,
    getVariantOptionValue,
} from '@/lib/medusa';
import {
    mockCarouselItems,
    getProductsByCategory as getMockProductsByCategory,
    getFeaturedProducts as getMockFeaturedProducts,
    getProductById as getMockProductById,
} from '@/data/mockProducts';

// ============================================
// 資料轉換
// ============================================

/**
 * 將 Medusa 商品轉換為前端 Product 格式
 */
function transformMedusaProduct(medusaProduct: MedusaProduct): Product {
    const variant = medusaProduct.variants?.[0];
    const metadata = medusaProduct.metadata || {};

    // 從 metadata 或 variant options 取得尺寸和顏色
    const size =
        getVariantOptionValue(variant, 'size') ||
        (metadata.size as string) ||
        'M';

    const color =
        getVariantOptionValue(variant, 'color') ||
        (metadata.color as string) ||
        '未標示';

    // 取得價格
    let price = getMedusaProductPrice(medusaProduct);

    // 若無價格，嘗試從 metadata 或 subtitle 提取
    if (price === 0) {
        if (metadata.price) {
            price = Number(metadata.price);
        } else if (medusaProduct.subtitle) {
            const match = medusaProduct.subtitle.match(/\$?(\d+)/);
            if (match) price = Number(match[1]);
        }
    }

    return {
        id: medusaProduct.id,
        variantId: variant?.id,
        name: medusaProduct.title,
        brand: (metadata.brand as string) || '品牌未知',
        category: (metadata.category as 'tops' | 'bottoms') || 'bottoms',
        price,
        originalPrice: metadata.originalPrice as number | undefined,
        condition: (metadata.condition as 'new' | 'like-new' | 'good' | 'fair') || 'good',
        size,
        color,
        description: medusaProduct.description || medusaProduct.subtitle || '',
        images: getMedusaProductImages(medusaProduct),
        isFeatured: Boolean(metadata.isFeatured),
        createdAt: medusaProduct.created_at,
    };
}

// ============================================
// 商品查詢 API
// ============================================

/**
 * 取得商品列表
 * @param categoryId - 可選，Medusa 分類 ID
 * @param categoryHandle - 可選，分類 handle (用於 metadata.category 篩選)
 */
export async function getProductList(options?: {
    categoryId?: string;
    categoryHandle?: string;
}): Promise<Product[]> {
    try {
        const params: { limit: number; category_id?: string[] } = { limit: 50 };

        // 如果有 categoryId，使用 Medusa 原生分類篩選
        if (options?.categoryId) {
            params.category_id = [options.categoryId];
        }

        const response = await getMedusaProducts(params);
        let products = response.products.map(transformMedusaProduct);

        // 如果沒有 categoryId 但有 handle，用 metadata.category 篩選
        if (!options?.categoryId && options?.categoryHandle) {
            products = products.filter(p => p.category === options.categoryHandle);
        }

        return products;
    } catch (error) {
        console.warn('Medusa API unavailable, using mock data:', error);
        return getMockProductsByCategory(options?.categoryHandle);
    }
}

/**
 * 取得精選商品
 */
export async function getFeaturedProducts(): Promise<Product[]> {
    try {
        const response = await getMedusaProducts({ limit: 50 });
        const products = response.products.map(transformMedusaProduct);

        // 篩選 isFeatured = true 的商品
        const featured = products.filter(p => p.isFeatured);

        // 如果沒有設定精選，返回前 4 個
        return featured.length > 0 ? featured.slice(0, 4) : products.slice(0, 4);
    } catch (error) {
        console.warn('Medusa API unavailable, using mock data:', error);
        return getMockFeaturedProducts();
    }
}

/**
 * 取得單一商品詳情
 * @param id - 商品 ID
 */
export async function getProductDetail(id: string): Promise<Product | null> {
    try {
        const medusaProduct = await getMedusaProduct(id);

        if (!medusaProduct) {
            // 嘗試從 Mock 取得（適用於舊的 prod-xxx 格式 ID）
            return getMockProductById(id) || null;
        }

        return transformMedusaProduct(medusaProduct);
    } catch (error) {
        console.warn('Medusa API unavailable, using mock data:', error);
        return getMockProductById(id) || null;
    }
}

/**
 * 取得輪播資料
 * 從 Medusa 精選商品生成輪播項目
 */
export async function getCarouselItems(): Promise<CarouselItem[]> {
    try {
        const response = await getMedusaProducts({ limit: 50 });
        const products = response.products.map(transformMedusaProduct);

        // 取得精選商品（最多 3 個）
        const featured = products.filter(p => p.isFeatured).slice(0, 3);

        // 如果沒有精選商品，取前 3 個商品
        const carouselProducts = featured.length > 0 ? featured : products.slice(0, 3);

        // 轉換為輪播格式
        return carouselProducts.map((product, index) => ({
            id: `carousel-${product.id}`,
            productId: product.id,
            title: index === 0 ? '本週精選' : index === 1 ? '人氣推薦' : '新品上架',
            subtitle: product.name,
            image: product.images[0] || 'https://images.unsplash.com/photo-1617331140180-e8262094733a?w=1200&h=600&fit=crop',
            linkUrl: `/products/${product.id}`,
        }));
    } catch (error) {
        console.warn('Medusa API unavailable for carousel, using mock data:', error);
        return mockCarouselItems;
    }
}
