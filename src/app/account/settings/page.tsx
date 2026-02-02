'use client';

import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';
import {
    updateCustomer,
    CustomerMetadata,
    ShippingAddress,
    StorePickup,
} from '@/lib/auth';
import ProfilePhotoUpload from '@/components/auth/ProfilePhotoUpload';

export default function SettingsPage() {
    const router = useRouter();
    const { user, isLoading, isAuthenticated, refreshUser } = useAuth();

    // 基本資料
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [phone, setPhone] = useState('');
    const [birthday, setBirthday] = useState('');
    const [gender, setGender] = useState<'male' | 'female' | 'other' | ''>('');

    // 宅配地址
    const [shippingRecipient, setShippingRecipient] = useState('');
    const [shippingPostalCode, setShippingPostalCode] = useState('');
    const [shippingCity, setShippingCity] = useState('');
    const [shippingDistrict, setShippingDistrict] = useState('');
    const [shippingAddress, setShippingAddress] = useState('');

    // 店到店
    const [storeType, setStoreType] = useState<'seven' | 'family' | 'hilife' | 'ok' | ''>('');
    const [storeName, setStoreName] = useState('');
    const [storeId, setStoreId] = useState('');

    // 匯款帳號
    const [bankAccountLast5, setBankAccountLast5] = useState('');

    // 狀態
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

    // 載入現有資料
    useEffect(() => {
        if (user) {
            setFirstName(user.first_name || '');
            setLastName(user.last_name || '');
            setPhone(user.metadata?.phone || user.phone || '');
            setBirthday(user.metadata?.birthday || '');
            setGender(user.metadata?.gender || '');

            const addr = user.metadata?.shipping_address;
            if (addr) {
                setShippingRecipient(addr.recipient || '');
                setShippingPostalCode(addr.postal_code || '');
                setShippingCity(addr.city || '');
                setShippingDistrict(addr.district || '');
                setShippingAddress(addr.address || '');
            }

            const pickup = user.metadata?.store_pickup;
            if (pickup) {
                setStoreType(pickup.store_type || '');
                setStoreName(pickup.store_name || '');
                setStoreId(pickup.store_id || '');
            }

            setBankAccountLast5(user.metadata?.bank_account_last5 || '');
        }
    }, [user]);

    // 未登入導向
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [isLoading, isAuthenticated, router]);

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        setMessage(null);

        try {
            const shippingAddr: ShippingAddress | undefined =
                shippingRecipient || shippingAddress
                    ? {
                        recipient: shippingRecipient,
                        postal_code: shippingPostalCode,
                        city: shippingCity,
                        district: shippingDistrict,
                        address: shippingAddress,
                    }
                    : undefined;

            const storePickup: StorePickup | undefined =
                storeType
                    ? {
                        store_type: storeType,
                        store_name: storeName,
                        store_id: storeId,
                    }
                    : undefined;

            const metadata: CustomerMetadata = {
                ...user?.metadata,
                phone: phone || undefined,
                birthday: birthday || undefined,
                gender: gender || undefined,
                shipping_address: shippingAddr,
                store_pickup: storePickup,
                bank_account_last5: bankAccountLast5 || undefined,
            };

            await updateCustomer({
                first_name: firstName || undefined,
                last_name: lastName || undefined,
                phone: phone || undefined,
                metadata,
            });

            await refreshUser();
            setMessage({ type: 'success', text: '資料已儲存成功！' });
        } catch (error) {
            setMessage({
                type: 'error',
                text: error instanceof Error ? error.message : '儲存失敗，請稍後再試'
            });
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="container-custom py-12 min-h-[60vh] flex items-center justify-center">
                <div className="text-text-secondary">載入中...</div>
            </div>
        );
    }

    if (!user) return null;

    return (
        <div className="container-custom py-12">
            <div className="max-w-2xl mx-auto">
                {/* 返回連結 */}
                <Link
                    href="/account"
                    className="inline-flex items-center gap-1 text-text-secondary hover:text-rose-gold mb-6 transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    返回會員中心
                </Link>

                <h1 className="text-3xl font-semibold text-text-primary mb-8">個人資料設定</h1>

                {/* 訊息提示 */}
                {message && (
                    <div className={`mb-6 p-4 rounded-soft ${message.type === 'success'
                            ? 'bg-green-50 border border-green-200 text-green-700'
                            : 'bg-red-50 border border-red-200 text-red-700'
                        }`}>
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* 頭像區塊 */}
                    <div className="bg-white rounded-softer shadow-soft p-6">
                        <h2 className="text-lg font-semibold text-text-primary mb-4">個人頭像</h2>
                        <ProfilePhotoUpload currentAvatarUrl={user.metadata?.avatar_url} />
                    </div>

                    {/* 基本資料 */}
                    <div className="bg-white rounded-softer shadow-soft p-6">
                        <h2 className="text-lg font-semibold text-text-primary mb-4">基本資料</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-1">姓氏</label>
                                <input
                                    type="text"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    className="input-field"
                                    placeholder="王"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-1">名字</label>
                                <input
                                    type="text"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    className="input-field"
                                    placeholder="小明"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-1">電話</label>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="input-field"
                                    placeholder="0912-345-678"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-1">生日</label>
                                <input
                                    type="date"
                                    value={birthday}
                                    onChange={(e) => setBirthday(e.target.value)}
                                    className="input-field"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-text-secondary mb-1">性別</label>
                                <div className="flex gap-4">
                                    {(['male', 'female', 'other'] as const).map((g) => (
                                        <label key={g} className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="gender"
                                                value={g}
                                                checked={gender === g}
                                                onChange={() => setGender(g)}
                                                className="text-rose-gold focus:ring-rose-gold"
                                            />
                                            <span className="text-text-primary">
                                                {g === 'male' ? '男' : g === 'female' ? '女' : '其他'}
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 宅配地址 */}
                    <div className="bg-white rounded-softer shadow-soft p-6">
                        <h2 className="text-lg font-semibold text-text-primary mb-4">宅配地址</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-text-secondary mb-1">收件人</label>
                                <input
                                    type="text"
                                    value={shippingRecipient}
                                    onChange={(e) => setShippingRecipient(e.target.value)}
                                    className="input-field"
                                    placeholder="收件人姓名"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-1">郵遞區號</label>
                                <input
                                    type="text"
                                    value={shippingPostalCode}
                                    onChange={(e) => setShippingPostalCode(e.target.value)}
                                    className="input-field"
                                    placeholder="100"
                                    maxLength={5}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-1">縣市</label>
                                <input
                                    type="text"
                                    value={shippingCity}
                                    onChange={(e) => setShippingCity(e.target.value)}
                                    className="input-field"
                                    placeholder="台北市"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-1">區域</label>
                                <input
                                    type="text"
                                    value={shippingDistrict}
                                    onChange={(e) => setShippingDistrict(e.target.value)}
                                    className="input-field"
                                    placeholder="大安區"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-text-secondary mb-1">詳細地址</label>
                                <input
                                    type="text"
                                    value={shippingAddress}
                                    onChange={(e) => setShippingAddress(e.target.value)}
                                    className="input-field"
                                    placeholder="忠孝東路四段123號5樓"
                                />
                            </div>
                        </div>
                    </div>

                    {/* 店到店 */}
                    <div className="bg-white rounded-softer shadow-soft p-6">
                        <h2 className="text-lg font-semibold text-text-primary mb-4">店到店取貨</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-text-secondary mb-1">超商類型</label>
                                <select
                                    value={storeType}
                                    onChange={(e) => setStoreType(e.target.value as typeof storeType)}
                                    className="input-field"
                                >
                                    <option value="">請選擇</option>
                                    <option value="seven">7-ELEVEN</option>
                                    <option value="family">全家 FamilyMart</option>
                                    <option value="hilife">萊爾富 Hi-Life</option>
                                    <option value="ok">OK 超商</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-1">店名</label>
                                <input
                                    type="text"
                                    value={storeName}
                                    onChange={(e) => setStoreName(e.target.value)}
                                    className="input-field"
                                    placeholder="大安門市"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-1">店號</label>
                                <input
                                    type="text"
                                    value={storeId}
                                    onChange={(e) => setStoreId(e.target.value)}
                                    className="input-field"
                                    placeholder="123456"
                                />
                            </div>
                        </div>
                    </div>

                    {/* 付款資訊 */}
                    <div className="bg-white rounded-softer shadow-soft p-6">
                        <h2 className="text-lg font-semibold text-text-primary mb-4">付款資訊</h2>
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-1">
                                匯款帳號後五碼
                            </label>
                            <input
                                type="text"
                                value={bankAccountLast5}
                                onChange={(e) => setBankAccountLast5(e.target.value.replace(/\D/g, '').slice(0, 5))}
                                className="input-field max-w-xs"
                                placeholder="12345"
                                maxLength={5}
                            />
                            <p className="text-sm text-text-muted mt-1">用於匯款核對</p>
                        </div>
                    </div>

                    {/* 儲存按鈕 */}
                    <div className="flex justify-end gap-4">
                        <Link href="/account" className="btn-secondary">
                            取消
                        </Link>
                        <button
                            type="submit"
                            disabled={isSaving}
                            className="btn-primary disabled:opacity-50"
                        >
                            {isSaving ? '儲存中...' : '儲存變更'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
