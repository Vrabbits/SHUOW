import { Suspense } from 'react';
import ProductCard from '@/components/ui/ProductCard';
import { getProductList } from '@/lib/products';
import { getCategories } from '@/lib/categories';
import ProductFilter from '@/components/ui/ProductFilter';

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

            {/* Products Count */}
            <p className="text-text-muted text-sm mb-6">
                共 {products.length} 件商品
            </p>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Empty State */}
            {products.length === 0 && (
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
