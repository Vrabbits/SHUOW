'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

export default function RegisterForm() {
    const router = useRouter();
    const { register, isLoading } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setError('');

        // 驗證密碼
        if (password !== confirmPassword) {
            setError('密碼不一致');
            return;
        }

        if (password.length < 8) {
            setError('密碼至少需要 8 個字元');
            return;
        }

        try {
            await register(email, password, firstName, lastName);
            router.push('/');
        } catch (err) {
            setError(err instanceof Error ? err.message : '註冊失敗，請稍後再試');
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            <div className="bg-white rounded-softer shadow-soft p-8">
                <h1 className="text-2xl font-semibold text-text-primary text-center mb-6">
                    建立帳號
                </h1>

                {error && (
                    <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-soft text-red-600 text-sm">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="lastName" className="block text-sm font-medium text-text-secondary mb-1">
                                姓氏
                            </label>
                            <input
                                type="text"
                                id="lastName"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                className="w-full px-4 py-2.5 border border-primary-300 rounded-soft focus:outline-none focus:ring-2 focus:ring-rose-gold focus:border-transparent transition-all"
                                placeholder="王"
                            />
                        </div>
                        <div>
                            <label htmlFor="firstName" className="block text-sm font-medium text-text-secondary mb-1">
                                名字
                            </label>
                            <input
                                type="text"
                                id="firstName"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                className="w-full px-4 py-2.5 border border-primary-300 rounded-soft focus:outline-none focus:ring-2 focus:ring-rose-gold focus:border-transparent transition-all"
                                placeholder="小明"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">
                            電子郵件 <span className="text-rose-gold">*</span>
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
                            密碼 <span className="text-rose-gold">*</span>
                        </label>
                        <input
                            type="password"
                            id="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={8}
                            className="w-full px-4 py-2.5 border border-primary-300 rounded-soft focus:outline-none focus:ring-2 focus:ring-rose-gold focus:border-transparent transition-all"
                            placeholder="至少 8 個字元"
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-text-secondary mb-1">
                            確認密碼 <span className="text-rose-gold">*</span>
                        </label>
                        <input
                            type="password"
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            minLength={8}
                            className="w-full px-4 py-2.5 border border-primary-300 rounded-soft focus:outline-none focus:ring-2 focus:ring-rose-gold focus:border-transparent transition-all"
                            placeholder="再次輸入密碼"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full btn-primary py-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? '註冊中...' : '建立帳號'}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-text-secondary text-sm">
                        已有帳號？{' '}
                        <Link href="/login" className="text-rose-gold hover:text-rose-dark font-medium">
                            立即登入
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
