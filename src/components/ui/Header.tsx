'use client';

import Link from 'next/link';
import { useState } from 'react';
import UserMenu from '@/components/auth/UserMenu';
import CartButton from '@/components/cart/CartButton';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-primary-200">
            <div className="container-custom">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-300 to-rose-gold flex items-center justify-center">
                            <span className="text-white font-semibold text-lg">M</span>
                        </div>
                        <span className="text-xl font-semibold text-text-primary group-hover:text-rose-gold transition-colors">
                            Mark的尋寶屋
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6">
                        <Link
                            href="/"
                            className="text-text-secondary hover:text-rose-gold transition-colors font-medium"
                        >
                            首頁
                        </Link>
                        <Link
                            href="/products?category=tops"
                            className="text-text-secondary hover:text-rose-gold transition-colors font-medium"
                        >
                            上著
                        </Link>
                        <Link
                            href="/products?category=bottoms"
                            className="text-text-secondary hover:text-rose-gold transition-colors font-medium"
                        >
                            下著
                        </Link>
                        <Link
                            href="/products"
                            className="btn-primary text-sm"
                        >
                            瀏覽全部
                        </Link>
                        <div className="border-l border-primary-300 pl-4 flex items-center gap-2">
                            <CartButton />
                            <UserMenu />
                        </div>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="md:hidden p-2 text-text-primary"
                        aria-label="Toggle menu"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <nav className="md:hidden py-4 border-t border-primary-200 animate-fade-in">
                        <div className="flex flex-col gap-4">
                            <Link
                                href="/"
                                className="text-text-secondary hover:text-rose-gold transition-colors font-medium py-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                首頁
                            </Link>
                            <Link
                                href="/products?category=tops"
                                className="text-text-secondary hover:text-rose-gold transition-colors font-medium py-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                上著
                            </Link>
                            <Link
                                href="/products?category=bottoms"
                                className="text-text-secondary hover:text-rose-gold transition-colors font-medium py-2"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                下著
                            </Link>
                            <Link
                                href="/products"
                                className="btn-primary text-center text-sm"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                瀏覽全部
                            </Link>
                        </div>
                    </nav>
                )}
            </div>
        </header>
    );
}
