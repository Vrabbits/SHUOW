/**
 * Medusa V2 API 客戶端
 * 用於與 Medusa 後端通訊
 */

const MEDUSA_BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || 'http://localhost:9000';
const PUBLISHABLE_API_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || '';

/**
 * 通用 Medusa API fetch 函數
 */
export async function medusaFetch<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...(PUBLISHABLE_API_KEY && { 'x-publishable-api-key': PUBLISHABLE_API_KEY }),
        ...options.headers,
    };

    const url = `${MEDUSA_BACKEND_URL}${endpoint}`;

    const response = await fetch(url, {
        ...options,
        headers,
        cache: 'no-store', // SSR 時不使用快取
    });

    if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Medusa API Error [${response.status}]: ${errorText}`);
    }

    return response.json();
}

// ============================================
// Medusa 類型定義
// ============================================

export interface MedusaImage {
    id: string;
    url: string;
}

export interface MedusaPrice {
    id: string;
    amount: number;
    currency_code: string;
}

export interface MedusaOptionValue {
    id: string;
    value: string;
    option_id: string;
    option?: {
        id: string;
        title: string;
    };
}

export interface MedusaVariant {
    id: string;
    title: string;
    sku: string | null;
    prices?: MedusaPrice[];
    calculated_price?: {
        calculated_amount: number;
        original_amount: number;
        currency_code: string;
    };
    options?: MedusaOptionValue[];
    inventory_quantity?: number;
    metadata?: Record<string, unknown>;
}

export interface MedusaProductCategory {
    id: string;
    name: string;
    handle: string;
}

export interface MedusaProduct {
    id: string;
    title: string;
    subtitle: string | null;
    description: string | null;
    handle: string;
    thumbnail: string | null;
    images: MedusaImage[];
    variants: MedusaVariant[];
    collection_id: string | null;
    categories?: MedusaProductCategory[];
    metadata: Record<string, unknown> | null;
    created_at: string;
    updated_at: string;
}

export interface MedusaCollection {
    id: string;
    title: string;
    handle: string;
}

// ============================================
// API 回應類型
// ============================================

export interface ProductListResponse {
    products: MedusaProduct[];
    count: number;
    offset: number;
    limit: number;
}

export interface ProductResponse {
    product: MedusaProduct;
}

export interface CollectionListResponse {
    collections: MedusaCollection[];
}

export interface CategoryListResponse {
    product_categories: MedusaProductCategory[];
}

// ============================================
// API 函數
// ============================================

/**
 * 取得商品列表
 */
export async function getMedusaProducts(params?: {
    limit?: number;
    offset?: number;
    category_id?: string[];
    collection_id?: string[];
    handle?: string;
}): Promise<ProductListResponse> {
    const searchParams = new URLSearchParams();

    // 加入 fields 以確保取得完整資料
    searchParams.set('fields', '+metadata,+variants.prices,+variants.options');

    if (params?.limit) searchParams.set('limit', params.limit.toString());
    if (params?.offset) searchParams.set('offset', params.offset.toString());
    if (params?.handle) searchParams.set('handle', params.handle);

    if (params?.category_id?.length) {
        params.category_id.forEach(id => searchParams.append('category_id[]', id));
    }
    if (params?.collection_id?.length) {
        params.collection_id.forEach(id => searchParams.append('collection_id[]', id));
    }

    const endpoint = `/store/products?${searchParams.toString()}`;
    return medusaFetch<ProductListResponse>(endpoint);
}

/**
 * 取得單一商品
 */
export async function getMedusaProduct(id: string): Promise<MedusaProduct | null> {
    try {
        const searchParams = new URLSearchParams();
        searchParams.set('fields', '+metadata,+variants.prices,+variants.options');

        const response = await medusaFetch<ProductResponse>(
            `/store/products/${id}?${searchParams.toString()}`
        );
        return response.product;
    } catch (error) {
        console.error('Failed to fetch product:', error);
        return null;
    }
}

/**
 * 取得商品分類
 */
export async function getMedusaCategories(): Promise<MedusaProductCategory[]> {
    try {
        const response = await medusaFetch<CategoryListResponse>('/store/product-categories');
        return response.product_categories || [];
    } catch (error) {
        console.error('Failed to fetch categories:', error);
        return [];
    }
}

/**
 * 取得商品集合 (Collections)
 */
export async function getMedusaCollections(): Promise<MedusaCollection[]> {
    try {
        const response = await medusaFetch<CollectionListResponse>('/store/collections');
        return response.collections || [];
    } catch (error) {
        console.error('Failed to fetch collections:', error);
        return [];
    }
}

// ============================================
// 工具函數
// ============================================

/**
 * 從 Medusa 商品取得價格（TWD，不需除以 100）
 */
export function getMedusaProductPrice(product: MedusaProduct): number {
    const variant = product.variants?.[0];
    if (!variant) return 0;

    // 優先使用 calculated_price
    if (variant.calculated_price) {
        return variant.calculated_price.calculated_amount;
    }

    // 否則使用 prices 陣列，優先取 TWD 價格
    if (variant.prices?.length) {
        const twdPrice = variant.prices.find(p => p.currency_code === 'twd');
        const price = twdPrice || variant.prices[0];
        return price.amount;
    }

    return 0;
}

/**
 * 從 Medusa 商品取得圖片 URL
 */
export function getMedusaProductImage(product: MedusaProduct): string {
    return product.thumbnail || product.images?.[0]?.url || 'https://images.unsplash.com/photo-1617331140180-e8262094733a?w=400&h=400&fit=crop';
}

/**
 * 從 Medusa 商品取得所有圖片 URL
 */
export function getMedusaProductImages(product: MedusaProduct): string[] {
    const images = product.images?.map(img => img.url) || [];
    if (product.thumbnail && !images.includes(product.thumbnail)) {
        images.unshift(product.thumbnail);
    }
    return images.length > 0 ? images : ['https://images.unsplash.com/photo-1617331140180-e8262094733a?w=400&h=400&fit=crop'];
}

/**
 * 從 Medusa Variant 取得選項值
 */
export function getVariantOptionValue(
    variant: MedusaVariant | undefined,
    optionTitle: string
): string | undefined {
    if (!variant?.options) return undefined;
    return variant.options.find(
        opt => opt.option?.title?.toLowerCase() === optionTitle.toLowerCase()
    )?.value;
}
