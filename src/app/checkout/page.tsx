'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { updateCart, completeCart, formatPrice, Cart } from '@/lib/cart';
import { paymentConfig } from '@/config/payment.config';

export default function CheckoutPage() {
    const router = useRouter();
    const { cart, refreshCart, clearCart } = useCart();
    const { user } = useAuth();

    // 聯絡資訊
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');

    // 配送方式
    const [shippingMethod, setShippingMethod] = useState<'store-pickup' | 'home-delivery'>('store-pickup');

    // 店到店資訊
    const [storeType, setStoreType] = useState<string>('seven');
    const [storeName, setStoreName] = useState('');
    const [storeId, setStoreId] = useState('');
    const [recipientName, setRecipientName] = useState('');
    const [recipientPhone, setRecipientPhone] = useState('');

    // 宅配資訊
    const [city, setCity] = useState('');
    const [district, setDistrict] = useState('');
    const [address, setAddress] = useState('');
    const [postalCode, setPostalCode] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const { storeTypes } = paymentConfig.shipping;

    // 預填會員資料
    useEffect(() => {
        if (user) {
            setEmail(user.email || '');
            setPhone(user.metadata?.phone || user.phone || '');

            if (user.metadata?.store_pickup) {
                const sp = user.metadata.store_pickup;
                setStoreType(sp.store_type || 'seven');
                setStoreName(sp.store_name || '');
                setStoreId(sp.store_id || '');
            }

            if (user.metadata?.shipping_address) {
                const addr = user.metadata.shipping_address;
                setRecipientName(addr.recipient || '');
                setCity(addr.city || '');
                setDistrict(addr.district || '');
                setAddress(addr.address || '');
                setPostalCode(addr.postal_code || '');
            }

            // 預填收件人
            if (!recipientName && (user.last_name || user.first_name)) {
                setRecipientName(`${user.last_name || ''}${user.first_name || ''}`);
            }
            if (!recipientPhone && user.metadata?.phone) {
                setRecipientPhone(user.metadata.phone);
            }
        }
    }, [user]);

    // 購物車為空時導向
    useEffect(() => {
        if (!cart || cart.items.length === 0) {
            router.push('/cart');
        }
    }, [cart, router]);

    // 強制登入檢查
    useEffect(() => {
        if (!user && cart && cart.items.length > 0) {
            // 儲存返回路徑
            sessionStorage.setItem('redirect_after_login', '/checkout');
            router.push('/login?redirect=/checkout');
        }
    }, [user, cart, router]);

    // 如果未登入且有購物車，顯示載入畫面（等待跳轉）
    if (!user && cart && cart.items.length > 0) {
        return (
            <div className="container-custom py-12 min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                    <div className="text-text-secondary mb-4">請先登入以完成結帳</div>
                    <Link href="/login?redirect=/checkout" className="btn-primary">
                        前往登入
                    </Link>
                </div>
            </div>
        );
    }

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!cart) return;

        // 驗證必填欄位
        if (!email) {
            setError('請填寫 Email');
            return;
        }

        if (shippingMethod === 'store-pickup') {
            if (!storeName || !storeId || !recipientName || !recipientPhone) {
                setError('請填寫完整的超商取貨資訊');
                return;
            }
        } else {
            if (!city || !address || !recipientName || !recipientPhone) {
                setError('請填寫完整的宅配地址');
                return;
            }
        }

        setIsSubmitting(true);
        setError(null);

        try {
            // 建立地址資料
            const storeTypeName = storeTypes.find(s => s.id === storeType)?.name || storeType;

            // 根據配送方式設定地址
            const addressData = shippingMethod === 'store-pickup'
                ? {
                    first_name: recipientName,
                    last_name: '',
                    phone: recipientPhone,
                    address_1: `${storeTypeName} ${storeName} (店號: ${storeId})`,
                    city: '超商取貨',
                    province: storeType,
                    postal_code: storeId,
                    country_code: 'tw',
                }
                : {
                    first_name: recipientName,
                    last_name: '',
                    phone: recipientPhone,
                    address_1: address,
                    city: city,
                    province: district,
                    postal_code: postalCode,
                    country_code: 'tw',
                };

            // Step 1: 更新購物車資訊（email + 地址）
            await updateCart(cart.id, {
                email,
                shipping_address: addressData,
                billing_address: addressData,
            });

            // Step 2: 完成訂單（透過 Medusa）
            const order = await completeCart(cart.id);

            // Step 3: 發送 TG 通知（若有設定）
            if (paymentConfig.telegram.enabled && paymentConfig.telegram.botToken) {
                try {
                    await fetch('/api/notify', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            orderId: order.id,
                            displayId: order.display_id,
                            email,
                            phone: recipientPhone,
                            total: order.total,
                            items: order.items?.map(item => ({
                                title: item.title,
                                quantity: item.quantity,
                                price: item.unit_price,
                            })) || [],
                            shippingMethod,
                            storeInfo: shippingMethod === 'store-pickup' ? {
                                type: storeTypeName,
                                name: storeName,
                                id: storeId,
                            } : undefined,
                            address: shippingMethod === 'home-delivery' ? {
                                city,
                                district,
                                address,
                            } : undefined,
                            createdAt: order.created_at,
                        }),
                    });
                } catch (notifyError) {
                    console.error('TG notification failed:', notifyError);
                }
            }

            // Step 4: 清除本地購物車狀態並導向訂單完成頁
            clearCart();
            router.push(`/order/${order.id}?success=true`);
        } catch (err) {
            console.error('Checkout failed:', err);
            setError(err instanceof Error ? err.message : '結帳失敗，請稍後再試');
        } finally {
            setIsSubmitting(false);
        }
    };

    if (!cart || cart.items.length === 0) {
        return (
            <div className="container-custom py-12 min-h-[60vh] flex items-center justify-center">
                <div className="text-text-secondary">載入中...</div>
            </div>
        );
    }

    return (
        <div className="container-custom py-12">
            <h1 className="text-3xl font-semibold text-text-primary mb-8">結帳</h1>

            {error && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-soft text-red-700">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* 左側：表單 */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* 聯絡資訊 */}
                        <div className="bg-white rounded-softer shadow-soft p-6">
                            <h2 className="text-lg font-semibold text-text-primary mb-4">聯絡資訊</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-1">
                                        Email *
                                    </label>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        className="input-field"
                                        placeholder="your@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-text-secondary mb-1">
                                        電話
                                    </label>
                                    <input
                                        type="tel"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        className="input-field"
                                        placeholder="0912-345-678"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* 配送方式 */}
                        <div className="bg-white rounded-softer shadow-soft p-6">
                            <h2 className="text-lg font-semibold text-text-primary mb-4">配送方式</h2>
                            <div className="space-y-3">
                                <label className={`flex items-center gap-3 p-4 border rounded-soft cursor-pointer transition-colors ${shippingMethod === 'store-pickup'
                                    ? 'border-rose-gold bg-rose-gold/5'
                                    : 'border-primary-200 hover:border-rose-gold'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="shipping"
                                        value="store-pickup"
                                        checked={shippingMethod === 'store-pickup'}
                                        onChange={() => setShippingMethod('store-pickup')}
                                        className="text-rose-gold focus:ring-rose-gold"
                                    />
                                    <div>
                                        <p className="font-medium text-text-primary">🏪 超商取貨</p>
                                        <p className="text-sm text-text-muted">免運費！至指定超商門市取貨</p>
                                    </div>
                                </label>
                                <label className={`flex items-center gap-3 p-4 border rounded-soft cursor-pointer transition-colors ${shippingMethod === 'home-delivery'
                                    ? 'border-rose-gold bg-rose-gold/5'
                                    : 'border-primary-200 hover:border-rose-gold'
                                    }`}>
                                    <input
                                        type="radio"
                                        name="shipping"
                                        value="home-delivery"
                                        checked={shippingMethod === 'home-delivery'}
                                        onChange={() => setShippingMethod('home-delivery')}
                                        className="text-rose-gold focus:ring-rose-gold"
                                    />
                                    <div>
                                        <p className="font-medium text-text-primary">📦 宅配到府</p>
                                        <p className="text-sm text-text-muted">運費 $60，滿 $1000 免運</p>
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* 店到店資訊 */}
                        {shippingMethod === 'store-pickup' && (
                            <div className="bg-white rounded-softer shadow-soft p-6">
                                <h2 className="text-lg font-semibold text-text-primary mb-4">超商取貨資訊</h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-2">
                                            選擇超商 *
                                        </label>
                                        <div className="grid grid-cols-4 gap-2">
                                            {storeTypes.map((store) => (
                                                <button
                                                    key={store.id}
                                                    type="button"
                                                    onClick={() => setStoreType(store.id)}
                                                    className={`p-3 rounded-soft border text-center transition-colors ${storeType === store.id
                                                        ? 'border-rose-gold bg-rose-gold/5 text-rose-gold'
                                                        : 'border-primary-200 hover:border-rose-gold'
                                                        }`}
                                                >
                                                    <span className="text-lg">{store.icon}</span>
                                                    <p className="text-xs mt-1">{store.name}</p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-text-secondary mb-1">
                                                門市名稱 *
                                            </label>
                                            <input
                                                type="text"
                                                value={storeName}
                                                onChange={(e) => setStoreName(e.target.value)}
                                                className="input-field"
                                                placeholder="如：信義威秀店"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-text-secondary mb-1">
                                                門市店號 *
                                            </label>
                                            <input
                                                type="text"
                                                value={storeId}
                                                onChange={(e) => setStoreId(e.target.value)}
                                                className="input-field"
                                                placeholder="如：123456"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-text-secondary mb-1">
                                                取貨人姓名 *
                                            </label>
                                            <input
                                                type="text"
                                                value={recipientName}
                                                onChange={(e) => setRecipientName(e.target.value)}
                                                className="input-field"
                                                placeholder="王小明"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-text-secondary mb-1">
                                                取貨人電話 *
                                            </label>
                                            <input
                                                type="tel"
                                                value={recipientPhone}
                                                onChange={(e) => setRecipientPhone(e.target.value)}
                                                className="input-field"
                                                placeholder="0912-345-678"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 宅配地址 */}
                        {shippingMethod === 'home-delivery' && (
                            <div className="bg-white rounded-softer shadow-soft p-6">
                                <h2 className="text-lg font-semibold text-text-primary mb-4">收貨地址</h2>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-text-secondary mb-1">
                                                收件人姓名 *
                                            </label>
                                            <input
                                                type="text"
                                                value={recipientName}
                                                onChange={(e) => setRecipientName(e.target.value)}
                                                className="input-field"
                                                placeholder="王小明"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-text-secondary mb-1">
                                                收件人電話 *
                                            </label>
                                            <input
                                                type="tel"
                                                value={recipientPhone}
                                                onChange={(e) => setRecipientPhone(e.target.value)}
                                                className="input-field"
                                                placeholder="0912-345-678"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-text-secondary mb-1">
                                                郵遞區號
                                            </label>
                                            <input
                                                type="text"
                                                value={postalCode}
                                                onChange={(e) => setPostalCode(e.target.value)}
                                                className="input-field"
                                                placeholder="100"
                                                maxLength={5}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-text-secondary mb-1">
                                                縣市 *
                                            </label>
                                            <input
                                                type="text"
                                                value={city}
                                                onChange={(e) => setCity(e.target.value)}
                                                className="input-field"
                                                placeholder="台北市"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-text-secondary mb-1">
                                                區域 *
                                            </label>
                                            <input
                                                type="text"
                                                value={district}
                                                onChange={(e) => setDistrict(e.target.value)}
                                                className="input-field"
                                                placeholder="大安區"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-text-secondary mb-1">
                                            詳細地址 *
                                        </label>
                                        <input
                                            type="text"
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            className="input-field"
                                            placeholder="忠孝東路四段123號5樓"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* 付款方式提示 */}
                        <div className="bg-amber-50 border border-amber-200 rounded-softer p-6">
                            <h2 className="text-lg font-semibold text-amber-800 mb-2 flex items-center gap-2">
                                <span>💳</span> 付款方式：銀行轉帳
                            </h2>
                            <p className="text-amber-700 text-sm">
                                確認下單後，將顯示匯款帳號資訊。請於 {paymentConfig.bankTransfer.paymentDeadlineDays} 天內完成轉帳，
                                並於備註填寫訂單編號，以便核對款項。
                            </p>
                        </div>
                    </div>

                    {/* 右側：訂單摘要 */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-softer shadow-soft p-6 sticky top-24">
                            <h2 className="text-lg font-semibold text-text-primary mb-4">訂單摘要</h2>

                            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                                {cart.items.map((item) => (
                                    <div key={item.id} className="flex gap-3">
                                        <div className="w-12 h-12 rounded-soft overflow-hidden bg-primary-100 flex-shrink-0">
                                            {item.thumbnail ? (
                                                <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-text-muted text-xs">無圖</div>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm text-text-primary truncate">{item.title}</p>
                                            <p className="text-xs text-text-muted">x{item.quantity}</p>
                                        </div>
                                        <p className="text-sm text-text-primary">
                                            {formatPrice(item.total)}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="border-t border-primary-200 pt-4 space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-text-secondary">小計</span>
                                    <span className="text-text-primary">
                                        {formatPrice(cart.subtotal || 0)}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-text-secondary">運費</span>
                                    <span className="text-text-primary">
                                        {shippingMethod === 'store-pickup'
                                            ? '免運費'
                                            : (cart.subtotal || 0) >= 1000
                                                ? '免運費'
                                                : 'NT$ 60'}
                                    </span>
                                </div>
                                <div className="border-t border-primary-200 pt-2 flex justify-between">
                                    <span className="font-semibold text-text-primary">應付金額</span>
                                    <span className="font-semibold text-rose-gold text-lg">
                                        {formatPrice(
                                            (cart.total || cart.subtotal || 0) +
                                            (shippingMethod === 'home-delivery' && (cart.subtotal || 0) < 1000 ? 60 : 0)
                                        )}
                                    </span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="btn-primary w-full mt-6 disabled:opacity-50"
                            >
                                {isSubmitting ? '處理中...' : '確認下單'}
                            </button>

                            <Link
                                href="/cart"
                                className="block text-center text-text-secondary hover:text-rose-gold mt-3 text-sm"
                            >
                                ← 返回購物車
                            </Link>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
