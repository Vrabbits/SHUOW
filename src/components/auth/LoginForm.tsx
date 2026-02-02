'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginForm() {
    const router = useRouter();
    const { login, isLoading } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            await login(email, password);
            router.push('/');
        } catch (err) {
            setError(err instanceof Error ? err.message : '登入失敗，請稍後再試');
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <div className="bg-white rounded-softer shadow-soft p-8">
                <h1 className="text-2xl font-semibold text-text-primary text-center mb-6">
                    會員登入
                </h1>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-soft text-red-600 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">
                            電子郵件
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="w-full px-4 py-2.5 border border-primary-300 rounded-soft focus:outline-none focus:ring-2 focus:ring-rose-gold focus:border-transparent transition-all"
                            placeholder="your@email.com"
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-text-secondary mb-1">
                            密碼
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={8}
                            className="w-full px-4 py-2.5 border border-primary-300 rounded-soft focus:outline-none focus:ring-2 focus:ring-rose-gold focus:border-transparent transition-all"
                            placeholder="••••••••"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? '登入中...' : '登入'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-text-secondary text-sm">
                        還沒有帳號？{' '}
                        <Link href="/register" className="text-rose-gold hover:text-rose-dark font-medium">
                            立即註冊
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
