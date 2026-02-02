'use client';

import { useState, useMemo } from 'react';
import ProductCard from '@/components/ui/ProductCard';
import AdvancedFilter, { FilterState } from '@/components/ui/AdvancedFilter';
import { Product } from '@/types/product';

interface ProductGridClientProps {
    products: Product[];
    initialCategory: string;
}

export default function ProductGridClient({ products, initialCategory }: ProductGridClientProps) {
    const [filters, setFilters] = useState<FilterState>({
        category: initialCategory,
        cup: '',
        band: '',
        size: '',        // 新增：一般尺寸篩選
        condition: '',
        color: '',
        sort: 'newest',
    });

    // 篩選與排序商品
    const filteredProducts = useMemo(() => {
        let result = [...products];

        // 篩選：罩杯（從 size 欄位解析，例如 "75C"）
        if (filters.cup) {
            result = result.filter((p) => {
                const match = p.size.match(/(\d+)([A-H])/i);
                return match && match[2].toUpperCase() === filters.cup.toUpperCase();
            });
        }

        // 篩選：下圍（從 size 欄位解析，例如 "75C"）
        if (filters.band) {
            result = result.filter((p) => {
                const match = p.size.match(/(\d+)/);
                return match && match[1] === filters.band;
            });
        }

        // 篩選：一般尺寸（精確匹配或包含）
        if (filters.size) {
            result = result.filter((p) => {
                const productSize = p.size.toUpperCase();
                const filterSize = filters.size.toUpperCase();
                // 精確匹配或尺寸包含在商品尺寸中
                return productSize === filterSize ||
                    productSize.includes(filterSize) ||
                    productSize.startsWith(filterSize);
            });
        }

        // 篩選：衣況
        if (filters.condition) {
            result = result.filter((p) => p.condition === filters.condition);
        }

        // 篩選：顏色（包含匹配）
        if (filters.color) {
            result = result.filter((p) =>
                p.color.toLowerCase().includes(filters.color.toLowerCase())
            );
        }

        // 排序
        switch (filters.sort) {
            case 'newest':
                result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
                break;
            case 'price-asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                result.sort((a, b) => b.price - a.price);
                break;
        }

        return result;
    }, [products, filters]);

    return (
        <>
            {/* 進階篩選器 - 傳入當前分類 */}
            <AdvancedFilter
                initialFilters={filters}
                onFilterChange={setFilters}
                activeCategory={initialCategory}
            />

            {/* 商品數量 */}
            <p className="text-text-muted text-sm mb-6">
                共 {filteredProducts.length} 件商品
                {filteredProducts.length !== products.length && (
                    <span className="text-rose-gold"> (已篩選 {products.length} 件中的 {filteredProducts.length} 件)</span>
                )}
            </p>

            {/* 商品網格 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* 無結果 */}
            {filteredProducts.length === 0 && (
                <div className="text-center py-20">
                    <div className="w-16 h-16 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                    </div>
                    <p className="text-text-secondary">沒有符合篩選條件的商品</p>
                    <button
                        onClick={() => setFilters({
                            ...filters,
                            cup: '',
                            band: '',
                            size: '',
                            condition: '',
                            color: '',
                        })}
                        className="mt-4 text-rose-gold hover:underline"
                    >
                        清除篩選條件
                    </button>
                </div>
            )}
        </>
    );
}
