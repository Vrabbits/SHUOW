'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/lib/cart';
import CartItem from './CartItem';

export default function CartDrawer() {
    const { cart, isOpen, closeCart, itemCount } = useCart();

    // 防止背景滾動
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <>
            {/* 背景遮罩 */}
            <div
                className="fixed inset-0 bg-black/50 z-40 transition-opacity"
                onClick={closeCart}
            />

            {/* 抽屜 */}
            <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in-right">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-primary-200">
                    <h2 className="text-lg font-semibold text-text-primary">
                        購物車 {itemCount > 0 && `(${itemCount})`}
                    </h2>
                    <button
                        onClick={closeCart}
                        className="p-2 text-text-secondary hover:text-rose-gold transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* 商品列表 */}
                <div className="flex-1 overflow-y-auto p-4">
                    {!cart || cart.items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center">
                            <svg className="w-16 h-16 text-primary-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            <p className="text-text-secondary mb-4">購物車是空的</p>
                            <button
                                onClick={closeCart}
                                className="btn-secondary text-sm"
                            >
                                繼續購物
                            </button>
                        </div>
                    ) : (
                        <div>
                            {cart.items.map((item) => (
                                <CartItem key={item.id} item={item} />
                            ))}
                        </div>
                    )}
                </div>

                {/* Footer */}
                {cart && cart.items.length > 0 && (
                    <div className="border-t border-primary-200 p-4 bg-primary-100">
                        {/* 小計 */}
                        <div className="flex justify-between mb-2">
                            <span className="text-text-secondary">小計</span>
                            <span className="font-medium text-text-primary">
                                {formatPrice(cart.subtotal || 0)}
                            </span>
                        </div>

                        {/* 運費提示 */}
                        <p className="text-sm text-text-muted mb-4">
                            運費將於結帳時計算
                        </p>

                        {/* 按鈕 */}
                        <div className="space-y-2">
                            <Link
                                href="/checkout"
                                onClick={closeCart}
                                className="btn-primary w-full text-center block"
                            >
                                前往結帳
                            </Link>
                            <Link
                                href="/cart"
                                onClick={closeCart}
                                className="btn-secondary w-full text-center block"
                            >
                                查看購物車
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}
