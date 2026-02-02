import { Suspense } from 'react';
import { getProductList } from '@/lib/products';
import { getCategories } from '@/lib/categories';
import ProductFilter from '@/components/ui/ProductFilter';
import ProductGridClient from '@/components/ui/ProductGridClient';

export const dynamic = 'force-dynamic';

interface PageProps {
    searchParams: Promise<{ category?: string }>;
}

export default async function ProductsPage({ searchParams }: PageProps) {
    const params = await searchParams;
    const categoryHandle = params.category || 'all';

    // 同時取得分類和商品
    const [categories, products] = await Promise.all([
        getCategories(),
        getProductList(categoryHandle === 'all' ? {} : { categoryHandle }),
    ]);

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

            {/* Category Filter (動態分類) */}
            <Suspense fallback={<div className="h-12" />}>
                <ProductFilter
                    categories={categories}
                    activeCategory={categoryHandle}
                />
            </Suspense>

            {/* Products Grid with Advanced Filtering */}
            <ProductGridClient
                products={products}
                initialCategory={categoryHandle}
            />
        </div>
    );
}

