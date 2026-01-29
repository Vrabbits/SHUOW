'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ui/ProductCard';
import { getProductsByCategory } from '@/data/mockProducts';
import { ProductCategory } from '@/types/product';

type CategoryFilter = 'all' | ProductCategory;

const categoryLabels: Record<CategoryFilter, string> = {
    all: '全部',
    tops: '上著',
    bottoms: '下著',
};

function ProductsContent() {
    const searchParams = useSearchParams();
    const categoryFromUrl = (searchParams.get('category') as CategoryFilter) || 'all';
    const [activeCategory, setActiveCategory] = useState<CategoryFilter>(categoryFromUrl);

    // 監聽 URL 參數變化，同步更新 state
    useEffect(() => {
        const category = (searchParams.get('category') as CategoryFilter) || 'all';
        setActiveCategory(category);
    }, [searchParams]);

    const filteredProducts = useMemo(() => {
        return getProductsByCategory(activeCategory === 'all' ? undefined : activeCategory);
    }, [activeCategory]);

    // 點擊分類按鈕時直接更新 state（不透過 URL）
    const handleCategoryClick = (category: CategoryFilter) => {
        setActiveCategory(category);
    };

    return (
        <div className="container-custom py-8 md:py-12 animate-fade-in">
            {/* Page Header */}
            <div className="text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-semibold text-text-primary mb-3">
                    商品列表
                </h1>
                <p className="text-text-secondary max-w-2xl mx-auto">
                    探索我們精心挑選的二手內衣，每一件都經過品質把關，等待與您相遇
                </p>
            </div>

            {/* Category Filter */}
            <div className="flex justify-center gap-3 mb-10">
                {(Object.keys(categoryLabels) as CategoryFilter[]).map((category) => (
                    <button
                        key={category}
                        onClick={() => handleCategoryClick(category)}
                        className={`px-6 py-2.5 rounded-full font-medium transition-all duration-200 ${activeCategory === category
                                ? 'bg-rose-gold text-white shadow-soft'
                                : 'bg-white text-text-secondary border border-primary-300 hover:border-rose-gold hover:text-rose-gold'
                            }`}
                    >
                        {categoryLabels[category]}
                    </button>
                ))}
            </div>

            {/* Products Count */}
            <p className="text-text-muted text-sm mb-6">
                共 {filteredProducts.length} 件商品
            </p>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Empty State */}
            {filteredProducts.length === 0 && (
                <div className="text-center py-20">
                    <div className="w-16 h-16 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                    </div>
                    <p className="text-text-secondary">目前沒有此分類的商品</p>
                </div>
            )}
        </div>
    );
}

export default function ProductsPage() {
    return (
        <Suspense fallback={
            <div className="container-custom py-8 md:py-12 text-center">
                <div className="animate-pulse">
                    <div className="h-10 bg-primary-200 rounded w-48 mx-auto mb-4"></div>
                    <div className="h-4 bg-primary-200 rounded w-96 mx-auto"></div>
                </div>
            </div>
        }>
            <ProductsContent />
        </Suspense>
    );
}
