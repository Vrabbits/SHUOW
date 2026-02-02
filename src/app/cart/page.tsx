'use client';

import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/lib/cart';
import CartItem from '@/components/cart/CartItem';

export default function CartPage() {
    const { cart, isLoading, itemCount } = useCart();

    if (isLoading) {
        return (
            <div className="container-custom py-12 min-h-[60vh] flex items-center justify-center">
                <div className="text-text-secondary">載入中...</div>
            </div>
        );
    }

    const isEmpty = !cart || cart.items.length === 0;

    return (
        <div className="container-custom py-12">
            <h1 className="text-3xl font-semibold text-text-primary mb-8">購物車</h1>

            {isEmpty ? (
                <div className="bg-white rounded-softer shadow-soft p-12 text-center">
                    <svg className="w-20 h-20 text-primary-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <h2 className="text-xl font-medium text-text-primary mb-2">購物車是空的</h2>
                    <p className="text-text-secondary mb-6">快去挑選喜歡的商品吧！</p>
                    <Link href="/products" className="btn-primary">
                        開始購物
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* 商品列表 */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-softer shadow-soft p-6">
                            <h2 className="text-lg font-semibold text-text-primary mb-4">
                                商品明細 ({itemCount} 件)
                            </h2>
                            <div>
                                {cart.items.map((item) => (
                                    <CartItem key={item.id} item={item} />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 訂單摘要 */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-softer shadow-soft p-6 sticky top-24">
                            <h2 className="text-lg font-semibold text-text-primary mb-4">訂單摘要</h2>

                            <div className="space-y-3 mb-6">
                                <div className="flex justify-between">
                                    <span className="text-text-secondary">小計</span>
                                    <span className="text-text-primary">
                                        {formatPrice(cart.subtotal || 0)}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-text-secondary">運費</span>
                                    <span className="text-text-muted">結帳時計算</span>
                                </div>
                                <div className="border-t border-primary-200 pt-3 flex justify-between">
                                    <span className="font-semibold text-text-primary">總計</span>
                                    <span className="font-semibold text-rose-gold text-lg">
                                        {formatPrice(cart.total || cart.subtotal || 0)}
                                    </span>
                                </div>
                            </div>

                            <Link
                                href="/checkout"
                                className="btn-primary w-full text-center block mb-3"
                            >
                                前往結帳
                            </Link>
                            <Link
                                href="/products"
                                className="btn-secondary w-full text-center block"
                            >
                                繼續購物
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
