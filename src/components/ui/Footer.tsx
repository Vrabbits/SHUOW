import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-primary-200 mt-20">
            <div className="container-custom py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-rose-gold flex items-center justify-center">
                                <span className="text-white font-semibold text-lg">M</span>
                            </div>
                            <span className="text-xl font-semibold text-text-primary">Mark的尋寶屋</span>
                        </div>
                        <p className="text-text-secondary leading-relaxed max-w-md">
                            Mark的尋寶屋是一個溫柔的二手內衣選物平台，讓每件內衣都能找到下一個珍惜它的主人。
                            我們相信，美好的事物值得被延續。
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-text-primary mb-4">快速連結</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/" className="text-text-secondary hover:text-rose-gold transition-colors">
                                    首頁
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?category=tops" className="text-text-secondary hover:text-rose-gold transition-colors">
                                    上著
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?category=bottoms" className="text-text-secondary hover:text-rose-gold transition-colors">
                                    下著
                                </Link>
                            </li>
                            <li>
                                <Link href="/products" className="text-text-secondary hover:text-rose-gold transition-colors">
                                    全部商品
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-semibold text-text-primary mb-4">聯絡我們</h4>
                        <ul className="space-y-2 text-text-secondary">
                            <li className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                                hello@mark-treasure.com
                            </li>
                            <li className="flex items-center gap-2">
                                <svg className="w-4 h-4 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                                台北市大安區
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-primary-300 mt-10 pt-6 text-center text-text-muted text-sm">
                    © 2026 Mark的尋寶屋. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
