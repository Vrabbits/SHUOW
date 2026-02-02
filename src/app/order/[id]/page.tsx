'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { getOrder, Order, formatPrice } from '@/lib/cart';
import { paymentConfig } from '@/config/payment.config';

interface OrderPageProps {
    params: Promise<{ id: string }>;
}

export default function OrderPage({ params }: OrderPageProps) {
    const [orderId, setOrderId] = useState<string>('');
    const [order, setOrder] = useState<Order | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const searchParams = useSearchParams();
    const isSuccess = searchParams.get('success') === 'true';

    useEffect(() => {
        params.then(p => setOrderId(p.id));
    }, [params]);

    useEffect(() => {
        if (!orderId) return;

        const fetchOrder = async () => {
            try {
                // 從 Medusa API 取得訂單
                const orderData = await getOrder(orderId);
                if (orderData) {
                    setOrder(orderData);
                } else {
                    setError('找不到此訂單');
                }
            } catch (err) {
                console.error('Failed to fetch order:', err);
                setError('無法載入訂單資訊');
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrder();
    }, [orderId]);

    const handleCopyAccount = () => {
        navigator.clipboard.writeText(paymentConfig.bankTransfer.accountNumber);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const { bankTransfer } = paymentConfig;
    const paymentDeadline = new Date();
    paymentDeadline.setDate(paymentDeadline.getDate() + bankTransfer.paymentDeadlineDays);

    if (isLoading) {
        return (
            <div className="container-custom py-12 min-h-[60vh] flex items-center justify-center">
                <div className="text-text-secondary">載入中...</div>
            </div>
        );
    }

    if (error || !order) {
        return (
            <div className="container-custom py-12 min-h-[60vh]">
                <div className="max-w-md mx-auto text-center">
                    <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-semibold text-text-primary mb-2">訂單不存在</h1>
                    <p className="text-text-secondary mb-6">{error}</p>
                    <Link href="/" className="btn-primary">
                        返回首頁
                    </Link>
                </div>
            </div>
        );
    }

    // 解析訂單狀態
    const getStatusDisplay = (status: string) => {
        switch (status) {
            case 'pending':
                return { text: '待付款', color: 'bg-yellow-100 text-yellow-700' };
            case 'completed':
            case 'paid':
                return { text: '已付款', color: 'bg-green-100 text-green-700' };
            case 'shipped':
                return { text: '已出貨', color: 'bg-blue-100 text-blue-700' };
            case 'delivered':
                return { text: '已送達', color: 'bg-green-100 text-green-700' };
            case 'canceled':
                return { text: '已取消', color: 'bg-gray-100 text-gray-700' };
            default:
                return { text: '處理中', color: 'bg-yellow-100 text-yellow-700' };
        }
    };

    const statusDisplay = getStatusDisplay(order.status);

    return (
        <div className="container-custom py-12">
            <div className="max-w-2xl mx-auto">
                {/* 成功訊息 */}
                {isSuccess && (
                    <div className="bg-green-50 border border-green-200 rounded-softer p-6 mb-8 text-center">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h1 className="text-2xl font-semibold text-green-700 mb-2">訂單已成立！</h1>
                        <p className="text-green-600">請於 {bankTransfer.paymentDeadlineDays} 天內完成轉帳付款</p>
                    </div>
                )}

                {/* 訂單資訊 */}
                <div className="bg-white rounded-softer shadow-soft p-6 mb-6">
                    <div className="flex justify-between items-start mb-4">
                        <h2 className="text-lg font-semibold text-text-primary">訂單資訊</h2>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusDisplay.color}`}>
                            {statusDisplay.text}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="text-text-muted">訂單編號</p>
                            <p className="text-text-primary font-mono text-lg">
                                #{order.display_id || order.id.slice(-8)}
                            </p>
                        </div>
                        <div>
                            <p className="text-text-muted">訂單日期</p>
                            <p className="text-text-primary">
                                {new Date(order.created_at).toLocaleDateString('zh-TW', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
                            </p>
                        </div>
                        <div>
                            <p className="text-text-muted">付款期限</p>
                            <p className="text-rose-gold font-medium">
                                {paymentDeadline.toLocaleDateString('zh-TW')}
                            </p>
                        </div>
                        <div>
                            <p className="text-text-muted">Email</p>
                            <p className="text-text-primary">{order.email}</p>
                        </div>
                    </div>
                </div>

                {/* 銀行轉帳資訊 */}
                <div className="bg-gradient-to-br from-rose-gold/10 to-primary-200 rounded-softer p-6 mb-6 border-2 border-rose-gold">
                    <h2 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                        <span>💳</span> 銀行轉帳資訊
                    </h2>

                    <div className="bg-white rounded-soft p-5 space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-text-muted">銀行</span>
                            <span className="text-text-primary font-medium">
                                {bankTransfer.bankName} ({bankTransfer.bankCode})
                            </span>
                        </div>

                        <div className="flex justify-between items-center">
                            <span className="text-text-muted">戶名</span>
                            <span className="text-text-primary font-medium">{bankTransfer.accountHolder}</span>
                        </div>

                        <div className="flex justify-between items-center">
                            <span className="text-text-muted">帳號</span>
                            <div className="flex items-center gap-2">
                                <span className="text-text-primary font-mono text-lg font-bold">
                                    {bankTransfer.accountNumber}
                                </span>
                                <button
                                    onClick={handleCopyAccount}
                                    className={`px-3 py-1 rounded-full text-sm transition-all ${copied
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-primary-200 text-text-secondary hover:bg-primary-300'
                                        }`}
                                >
                                    {copied ? '✓ 已複製' : '複製'}
                                </button>
                            </div>
                        </div>

                        <div className="flex justify-between items-center border-t border-primary-200 pt-4">
                            <span className="text-text-muted">應付金額</span>
                            <span className="text-rose-gold font-bold text-2xl">
                                {formatPrice(order.total)}
                            </span>
                        </div>

                        <div className="border-t border-primary-200 pt-4">
                            <p className="text-rose-gold font-medium text-sm">
                                ⚠️ 請於匯款備註填寫訂單編號：#{order.display_id || order.id.slice(-8)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* 收貨地址 */}
                {order.shipping_address && (
                    <div className="bg-white rounded-softer shadow-soft p-6 mb-6">
                        <h2 className="text-lg font-semibold text-text-primary mb-4">收貨資訊</h2>
                        <div className="space-y-2">
                            <p className="text-text-primary">
                                <span className="text-text-muted">收件人：</span>
                                {order.shipping_address.first_name} {order.shipping_address.last_name}
                            </p>
                            <p className="text-text-primary">
                                <span className="text-text-muted">電話：</span>
                                {order.shipping_address.phone || '-'}
                            </p>
                            <p className="text-text-primary">
                                <span className="text-text-muted">
                                    {order.shipping_address.city === '超商取貨' ? '取貨門市：' : '地址：'}
                                </span>
                                {order.shipping_address.city === '超商取貨'
                                    ? order.shipping_address.address_1
                                    : `${order.shipping_address.postal_code || ''} ${order.shipping_address.city || ''} ${order.shipping_address.province || ''} ${order.shipping_address.address_1 || ''}`
                                }
                            </p>
                        </div>
                    </div>
                )}

                {/* 商品明細 */}
                <div className="bg-white rounded-softer shadow-soft p-6 mb-6">
                    <h2 className="text-lg font-semibold text-text-primary mb-4">商品明細</h2>
                    <div className="space-y-4">
                        {order.items?.map((item) => (
                            <div key={item.id} className="flex gap-4 py-3 border-b border-primary-100 last:border-0">
                                <div className="w-16 h-16 rounded-soft overflow-hidden bg-primary-100 flex-shrink-0">
                                    {item.thumbnail ? (
                                        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-text-muted text-xs">無圖</div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-text-primary">{item.title}</p>
                                    <p className="text-sm text-text-muted">數量：{item.quantity}</p>
                                </div>
                                <p className="font-medium text-text-primary">
                                    {formatPrice(item.total)}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-primary-200 mt-4 pt-4 space-y-2">
                        <div className="flex justify-between">
                            <span className="text-text-secondary">小計</span>
                            <span className="text-text-primary">{formatPrice(order.subtotal)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-text-secondary">運費</span>
                            <span className="text-text-primary">{formatPrice(order.shipping_total)}</span>
                        </div>
                        <div className="flex justify-between text-lg font-semibold">
                            <span className="text-text-primary">總計</span>
                            <span className="text-rose-gold">{formatPrice(order.total)}</span>
                        </div>
                    </div>
                </div>

                {/* 按鈕 */}
                <div className="flex gap-4">
                    <Link href="/products" className="btn-secondary flex-1 text-center">
                        繼續購物
                    </Link>
                    <Link href="/account" className="btn-primary flex-1 text-center">
                        我的訂單
                    </Link>
                </div>
            </div>
        </div>
    );
}
