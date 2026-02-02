'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { Category } from '@/lib/categories';

interface ProductFilterProps {
    categories: Category[];
    activeCategory: string;
}

export default function ProductFilter({ categories, activeCategory }: ProductFilterProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = 200;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -scrollAmount : scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    return (
        <div className="relative flex items-center gap-2 mb-10">
            {/* 左箭頭 */}
            <button
                onClick={() => scroll('left')}
                className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-primary-300 flex items-center justify-center hover:border-rose-gold hover:text-rose-gold transition-all shadow-sm"
                aria-label="往左滑動"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            {/* 分類按鈕容器 */}
            <div
                ref={scrollRef}
                className="flex-1 flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth px-2"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {/* 「全部」按鈕 */}
                <Link
                    href="/products"
                    className={`flex-shrink-0 px-6 py-2.5 rounded-full font-medium transition-all duration-200 ${activeCategory === 'all'
                            ? 'bg-rose-gold text-white shadow-soft'
                            : 'bg-white text-text-secondary border border-primary-300 hover:border-rose-gold hover:text-rose-gold'
                        }`}
                >
                    全部
                </Link>

                {/* 動態分類按鈕 */}
                {categories.map((category) => (
                    <Link
                        key={category.id}
                        href={`/products?category=${category.handle}`}
                        className={`flex-shrink-0 px-6 py-2.5 rounded-full font-medium transition-all duration-200 whitespace-nowrap ${activeCategory === category.handle
                                ? 'bg-rose-gold text-white shadow-soft'
                                : 'bg-white text-text-secondary border border-primary-300 hover:border-rose-gold hover:text-rose-gold'
                            }`}
                    >
                        {category.name}
                    </Link>
                ))}
            </div>

            {/* 右箭頭 */}
            <button
                onClick={() => scroll('right')}
                className="flex-shrink-0 w-10 h-10 rounded-full bg-white border border-primary-300 flex items-center justify-center hover:border-rose-gold hover:text-rose-gold transition-all shadow-sm"
                aria-label="往右滑動"
            >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>
        </div>
    );
}
