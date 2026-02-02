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

    // 從 Medusa categories 陣列取得分類 handle，優先使用第一個分類
    const categoryFromMedusa = medusaProduct.categories?.[0]?.handle;
    const category = (categoryFromMedusa || metadata.category || 'tops') as 'tops' | 'bottoms' | 'socks' | 'swimwear' | 'bodysuits';

    return {
        id: medusaProduct.id,
        variantId: variant?.id,
        name: medusaProduct.title,
        brand: (metadata.brand as string) || '品牌未知',
        category,
        price,
        originalPrice: metadata.originalPrice as number | undefined,
        condition: (metadata.condition as 'new' | 'like-new' | 'good' | 'fair') || 'good',
        size,
        color,
        description: medusaProduct.description || medusaProduct.subtitle || '',
        images: getMedusaProductImages(medusaProduct),
        isFeatured: Boolean(metadata.isFeatured),
        isSold: Boolean(metadata.isSold),
        defects: metadata.defects as string | undefined,
        providerInfo: metadata.providerInfo as Product['providerInfo'],
        createdAt: medusaProduct.created_at,
    };
}

// ============================================
// 商品查詢 API
// ============================================

/**
 * 取得商品列表
 * @param categoryHandle - 可選，分類 handle（如 'tops', 'bottoms' 等）
 * 
 * 篩選邏輯：
 * 1. 先透過 categoryHandle 查詢 Medusa 取得對應的 category_id
 * 2. 使用 Medusa API 原生 category_id 參數進行篩選
 * 3. 如果 categoryHandle 為空或 'all'，則取得所有商品
 */
export async function getProductList(options?: {
    categoryHandle?: string;
}): Promise<Product[]> {
    try {
        const categoryHandle = options?.categoryHandle;

        // 構建查詢參數
        const params: { limit: number; category_id?: string[] } = { limit: 50 };

        // 如果有指定分類 handle，先從 Medusa 取得對應的 category ID
        if (categoryHandle && categoryHandle !== 'all') {
            const { getMedusaCategories } = await import('@/lib/medusa');
            const categories = await getMedusaCategories();
            const targetCategory = categories.find(c => c.handle === categoryHandle);

            if (targetCategory) {
                params.category_id = [targetCategory.id];
                console.log(`[getProductList] 使用 Medusa 分類篩選: ${categoryHandle} (ID: ${targetCategory.id})`);
            } else {
                console.warn(`[getProductList] 找不到分類: ${categoryHandle}，將顯示所有商品`);
            }
        }

        const response = await getMedusaProducts(params);
        const products = response.products.map(transformMedusaProduct);

        console.log(`[getProductList] 取得 ${products.length} 件商品 (分類: ${categoryHandle || 'all'})`);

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
