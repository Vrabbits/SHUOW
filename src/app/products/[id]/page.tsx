'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getProductById } from '@/data/mockProducts';
import { ProductCondition } from '@/types/product';

const conditionLabels: Record<ProductCondition, { text: string; color: string; description: string }> = {
    'new': { text: '全新', color: 'bg-green-100 text-green-700', description: '吊牌未拆，從未穿著' },
    'like-new': { text: '近全新', color: 'bg-blue-100 text-blue-700', description: '僅試穿或穿著 1-2 次' },
    'good': { text: '良好', color: 'bg-amber-100 text-amber-700', description: '有輕微使用痕跡' },
    'fair': { text: '尚可', color: 'bg-gray-100 text-gray-600', description: '有明顯使用痕跡' },
};

export default function ProductDetailPage() {
    const params = useParams();
    const productId = params.id as string;
    const product = getProductById(productId);

    if (!product) {
        return (
            <div className="container-custom py-20 text-center">
                <div className="w-20 h-20 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-10 h-10 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h1 className="text-2xl font-semibold text-text-primary mb-3">找不到此商品</h1>
                <p className="text-text-secondary mb-6">該商品可能已下架或連結有誤</p>
                <Link href="/products" className="btn-primary inline-block">
                    返回商品列表
                </Link>
            </div>
        );
    }

    const condition = conditionLabels[product.condition];
    const discount = product.originalPrice
        ? Math.round((1 - product.price / product.originalPrice) * 100)
        : 0;

    return (
        <div className="container-custom py-8 md:py-12 animate-fade-in">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-text-muted mb-8">
                <Link href="/" className="hover:text-rose-gold transition-colors">首頁</Link>
                <span>/</span>
                <Link href="/products" className="hover:text-rose-gold transition-colors">商品列表</Link>
                <span>/</span>
                <span className="text-text-primary">{product.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                {/* Image Section */}
                <div className="space-y-4">
                    <div className="aspect-square rounded-softer overflow-hidden bg-primary-100 shadow-soft">
                        <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {/* Thumbnail gallery placeholder */}
                    <div className="flex gap-3">
                        {product.images.map((image, index) => (
                            <button
                                key={index}
                                className="w-20 h-20 rounded-soft overflow-hidden border-2 border-rose-gold bg-primary-100"
                            >
                                <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>

                {/* Product Info */}
                <div className="space-y-6">
                    {/* Brand */}
                    <p className="text-text-muted">{product.brand}</p>

                    {/* Name */}
                    <h1 className="text-3xl md:text-4xl font-semibold text-text-primary">
                        {product.name}
                    </h1>

                    {/* Price */}
                    <div className="flex items-center gap-4">
                        <span className="text-3xl font-bold text-rose-gold">
                            NT$ {product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                            <>
                                <span className="text-xl text-text-muted line-through">
                                    ${product.originalPrice.toLocaleString()}
                                </span>
                                <span className="px-3 py-1 bg-rose-gold text-white text-sm font-medium rounded-full">
                                    省 {discount}%
                                </span>
                            </>
                        )}
                    </div>

                    {/* Condition */}
                    <div className="bg-primary-100 rounded-soft p-4">
                        <div className="flex items-center gap-3 mb-2">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${condition.color}`}>
                                {condition.text}
                            </span>
                            <span className="text-text-secondary text-sm">{condition.description}</span>
                        </div>
                    </div>

                    {/* Specs */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white rounded-soft p-4 border border-primary-200">
                            <p className="text-text-muted text-sm mb-1">尺寸</p>
                            <p className="text-text-primary font-medium text-lg">{product.size}</p>
                        </div>
                        <div className="bg-white rounded-soft p-4 border border-primary-200">
                            <p className="text-text-muted text-sm mb-1">顏色</p>
                            <p className="text-text-primary font-medium text-lg">{product.color}</p>
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <h3 className="text-lg font-semibold text-text-primary mb-2">商品描述</h3>
                        <p className="text-text-secondary leading-relaxed">{product.description}</p>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex gap-4 pt-4">
                        <button className="btn-primary flex-1 flex items-center justify-center gap-2">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            加入購物車
                        </button>
                        <button className="btn-secondary px-6">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                        </button>
                    </div>

                    {/* Trust badges */}
                    <div className="flex items-center gap-6 pt-4 border-t border-primary-200">
                        <div className="flex items-center gap-2 text-text-secondary text-sm">
                            <svg className="w-5 h-5 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            品質保證
                        </div>
                        <div className="flex items-center gap-2 text-text-secondary text-sm">
                            <svg className="w-5 h-5 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                            安心包裝
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
