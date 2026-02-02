/**
 * 分類資料服務層
 * 從 Medusa 取得動態分類
 */

import { getMedusaCategories, MedusaProductCategory } from '@/lib/medusa';

export interface Category {
    id: string;
    name: string;
    handle: string;
}

// 預設分類（當 Medusa 無分類時使用）
const defaultCategories: Category[] = [
    { id: 'tops', name: '上著', handle: 'tops' },
    { id: 'bottoms', name: '下著', handle: 'bottoms' },
    { id: 'socks', name: '襪子', handle: 'socks' },
    { id: 'swimwear', name: '泳衣', handle: 'swimwear' },
    { id: 'bodysuits', name: '連身式內衣', handle: 'bodysuits' },
];

/**
 * 將 Medusa 分類轉換為前端格式
 */
function transformCategory(medusaCategory: MedusaProductCategory): Category {
    return {
        id: medusaCategory.id,
        name: medusaCategory.name,
        handle: medusaCategory.handle,
    };
}

/**
 * 取得所有商品分類
 */
export async function getCategories(): Promise<Category[]> {
    try {
        const medusaCategories = await getMedusaCategories();

        if (medusaCategories.length === 0) {
            console.warn('No categories from Medusa, using defaults');
            return defaultCategories;
        }

        return medusaCategories.map(transformCategory);
    } catch (error) {
        console.warn('Failed to fetch categories, using defaults:', error);
        return defaultCategories;
    }
}

/**
 * 根據 handle 取得分類
 */
export async function getCategoryByHandle(handle: string): Promise<Category | null> {
    const categories = await getCategories();
    return categories.find(c => c.handle === handle) || null;
}
