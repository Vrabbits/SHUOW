/**
 * 商品分類
 * - tops: 上著
 * - bottoms: 下著
 * - socks: 襪子
 * - swimwear: 泳衣
 * - bodysuits: 連身式內衣
 */
export type ProductCategory = 'tops' | 'bottoms' | 'socks' | 'swimwear' | 'bodysuits';

/**
 * 商品狀態評級
 * - new: 全新（吊牌未拆）
 * - like-new: 近全新（穿過1-2次）
 * - good: 良好（有輕微使用痕跡）
 * - fair: 尚可（有明顯使用痕跡）
 */
export type ProductCondition = 'new' | 'like-new' | 'good' | 'fair';

/**
 * 內衣尺寸類型
 */
export interface BraSize {
    /** 罩杯 (A-H) */
    cup: string;
    /** 下圍 (65-90) */
    band: number;
}

/**
 * 原擁有者資訊（用於試穿參考）
 */
export interface ProviderInfo {
    /** 身高 (cm) */
    height?: number;
    /** 體重 (kg) */
    weight?: number;
    /** 胸圍 (cm) */
    bust?: number;
    /** 腰圍 (cm) */
    waist?: number;
    /** 臀圍 (cm) */
    hip?: number;
}

/**
 * 商品介面定義
 */
export interface Product {
    /** 商品唯一識別碼 */
    id: string;
    /** 商品變體 ID（用於購物車） */
    variantId?: string;
    /** 商品名稱 */
    name: string;
    /** 品牌名稱 */
    brand: string;
    /** 商品分類 */
    category: ProductCategory;
    /** 售價（TWD） */
    price: number;
    /** 原價（TWD），選填 */
    originalPrice?: number;
    /** 商品狀態 */
    condition: ProductCondition;
    /** 尺寸（通用顯示） */
    size: string;
    /** 內衣尺寸（詳細） */
    braSize?: BraSize;
    /** 顏色 */
    color: string;
    /** 商品描述 */
    description: string;
    /** 瑕疵說明 */
    defects?: string;
    /** 商品圖片 URL 陣列 */
    images: string[];
    /** 原擁有者資訊 */
    providerInfo?: ProviderInfo;
    /** 是否為精選商品 */
    isFeatured: boolean;
    /** 是否已售出 */
    isSold?: boolean;
    /** 建立時間（ISO 8601 格式） */
    createdAt: string;
}

/**
 * 輪播項目介面
 */
export interface CarouselItem {
    /** 輪播項目唯一識別碼 */
    id: string;
    /** 關聯商品 ID */
    productId: string;
    /** 輪播標題 */
    title: string;
    /** 輪播副標題 */
    subtitle: string;
    /** 輪播圖片 URL */
    image: string;
    /** 連結目標 URL */
    linkUrl: string;
}

/**
 * API 回應 - 商品列表
 */
export interface ProductListResponse {
    products: Product[];
    total: number;
    page: number;
    pageSize: number;
}

/**
 * API 回應 - 輪播資料
 */
export interface CarouselResponse {
    items: CarouselItem[];
}
