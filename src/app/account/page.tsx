'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function AccountPage() {
    const router = useRouter();
    const { user, isLoading, isAuthenticated, logout } = useAuth();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/login');
        }
    }, [isLoading, isAuthenticated, router]);

    const handleLogout = async () => {
        await logout();
        router.push('/');
    };

    if (isLoading) {
        return (
            <div className="container-custom py-12 md:py-20 min-h-[60vh] flex items-center justify-center">
                <div className="text-text-secondary">載入中...</div>
            </div>
        );
    }

    if (!isAuthenticated || !user) {
        return null;
    }

    const displayName = user.first_name || user.email?.split('@')[0] || '會員';
    const avatarUrl = user.metadata?.avatar_url;

    return (
        <div className="container-custom py-12 md:py-20">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-3xl font-semibold text-text-primary mb-8">會員中心</h1>

                {/* 會員資料卡 */}
                <div className="bg-white rounded-softer shadow-soft p-6 mb-6">
                    <div className="flex justify-between items-start mb-4">
                        <h2 className="text-lg font-semibold text-text-primary">基本資料</h2>
                        <Link
                            href="/account/settings"
                            className="text-rose-gold hover:text-rose-dark text-sm font-medium transition-colors"
                        >
                            編輯資料 →
                        </Link>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-4">
                            <div className="w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-primary-300 to-rose-gold flex items-center justify-center shadow-soft">
                                {avatarUrl ? (
                                    <img src={avatarUrl} alt="頭像" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-white font-semibold text-3xl">
                                        {displayName.charAt(0).toUpperCase()}
                                    </span>
                                )}
                            </div>
                            <div>
                                <p className="font-medium text-text-primary text-lg">
                                    {user.last_name}{user.first_name || '會員'}
                                </p>
                                <p className="text-sm text-text-secondary">{user.email}</p>
                                {user.metadata?.phone && (
                                    <p className="text-sm text-text-muted">{user.metadata.phone}</p>
                                )}
                            </div>
                        </div>

                        <div className="border-t border-primary-200 pt-4 grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-text-muted">電話</p>
                                <p className="text-text-primary">{user.metadata?.phone || user.phone || '—'}</p>
                            </div>
                            <div>
                                <p className="text-sm text-text-muted">生日</p>
                                <p className="text-text-primary">{user.metadata?.birthday || '—'}</p>
                            </div>
                            <div>
                                <p className="text-sm text-text-muted">性別</p>
                                <p className="text-text-primary">
                                    {user.metadata?.gender === 'male' ? '男' :
                                        user.metadata?.gender === 'female' ? '女' :
                                            user.metadata?.gender === 'other' ? '其他' : '—'}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-text-muted">加入日期</p>
                                <p className="text-text-primary">
                                    {new Date(user.created_at).toLocaleDateString('zh-TW')}
                                </p>
                            </div>
                        </div>

                        {/* 收貨資訊 */}
                        {(user.metadata?.shipping_address || user.metadata?.store_pickup) && (
                            <div className="border-t border-primary-200 pt-4">
                                <p className="text-sm text-text-muted mb-2">收貨資訊</p>
                                {user.metadata?.shipping_address && (
                                    <p className="text-text-primary text-sm">
                                        📦 {user.metadata.shipping_address.city}
                                        {user.metadata.shipping_address.district}
                                        {user.metadata.shipping_address.address}
                                    </p>
                                )}
                                {user.metadata?.store_pickup && (
                                    <p className="text-text-primary text-sm mt-1">
                                        🏪 {user.metadata.store_pickup.store_type === 'seven' ? '7-11' :
                                            user.metadata.store_pickup.store_type === 'family' ? '全家' :
                                                user.metadata.store_pickup.store_type === 'hilife' ? '萊爾富' : 'OK超商'}
                                        {' '}{user.metadata.store_pickup.store_name}
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* 快速連結 */}
                <div className="bg-white rounded-softer shadow-soft p-6 mb-6">
                    <h2 className="text-lg font-semibold text-text-primary mb-4">快速連結</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <Link
                            href="/account/settings"
                            className="p-4 border border-primary-200 rounded-soft hover:border-rose-gold hover:bg-primary-100 transition-all text-center"
                        >
                            <svg className="w-6 h-6 mx-auto mb-2 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                            <span className="text-text-secondary text-sm">編輯資料</span>
                        </Link>
                        <Link
                            href="/products"
                            className="p-4 border border-primary-200 rounded-soft hover:border-rose-gold hover:bg-primary-100 transition-all text-center"
                        >
                            <svg className="w-6 h-6 mx-auto mb-2 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                            <span className="text-text-secondary text-sm">瀏覽商品</span>
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="p-4 border border-primary-200 rounded-soft hover:border-red-300 hover:bg-red-50 transition-all text-center"
                        >
                            <svg className="w-6 h-6 mx-auto mb-2 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            <span className="text-text-secondary text-sm">登出</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

