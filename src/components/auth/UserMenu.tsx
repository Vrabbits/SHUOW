'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/contexts/AuthContext';

export default function UserMenu() {
    const { user, isLoading, isAuthenticated, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // 點擊外部關閉選單
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = async () => {
        await logout();
        setIsOpen(false);
    };

    // 載入中
    if (isLoading) {
        return (
            <div className="w-8 h-8 rounded-full bg-primary-200 animate-pulse" />
        );
    }

    // 未登入
    if (!isAuthenticated) {
        return (
            <div className="flex items-center gap-2">
                <Link
                    href="/login"
                    className="text-text-secondary hover:text-rose-gold transition-colors font-medium text-sm"
                >
                    登入
                </Link>
                <Link
                    href="/register"
                    className="btn-primary text-sm px-4 py-2"
                >
                    註冊
                </Link>
            </div>
        );
    }

    // 已登入
    const displayName = user?.first_name || user?.email?.split('@')[0] || '會員';

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary-300 to-rose-gold flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                        {displayName.charAt(0).toUpperCase()}
                    </span>
                </div>
                <span className="hidden md:block text-text-primary font-medium">
                    {displayName}
                </span>
                <svg
                    className={`w-4 h-4 text-text-secondary transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* 下拉選單 */}
            {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-soft shadow-hover border border-primary-200 py-2 z-50 animate-fade-in">
                    <div className="px-4 py-2 border-b border-primary-200">
                        <p className="text-sm font-medium text-text-primary">{displayName}</p>
                        <p className="text-xs text-text-muted truncate">{user?.email}</p>
                    </div>

                    <Link
                        href="/account"
                        onClick={() => setIsOpen(false)}
                        className="block px-4 py-2 text-sm text-text-secondary hover:bg-primary-100 hover:text-rose-gold transition-colors"
                    >
                        會員中心
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:bg-primary-100 hover:text-rose-gold transition-colors"
                    >
                        登出
                    </button>
                </div>
            )}
        </div>
    );
}
