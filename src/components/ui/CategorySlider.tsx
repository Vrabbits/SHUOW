'use client';

import Link from 'next/link';
import { useRef } from 'react';

interface Category {
    id: string;
    name: string;
    handle: string;
}

interface CategorySliderProps {
    categories: Category[];
}

// 分類預設圖片（使用本地圖片）
const categoryImages: Record<string, string> = {
    tops: '/images/categories/category-tops.jpg',
    bottoms: '/images/categories/category-bottoms.jpg',
    socks: '/images/categories/category-socks.jpg',
    swimwear: '/images/categories/category-swimwear.jpg',
    bodysuits: '/images/categories/category-bodysuits.jpg',
    default: '/images/categories/category-tops.jpg',
};

// 分類預設描述
const categoryDescriptions: Record<string, string> = {
    tops: '胸罩、運動內衣',
    bottoms: '內褲、丁字褲',
    socks: '絲襪、棉襪',
    swimwear: '比基尼、連身泳衣',
    bodysuits: '連體內衣、緊身衣',
    default: '精選商品',
};

export default function CategorySlider({ categories }: CategorySliderProps) {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: 'left' | 'right') => {
        if (scrollRef.current) {
            const scrollAmount = direction === 'left' ? -320 : 320;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section className="container-custom py-10 md:py-16">
            <h2 className="section-title text-center">選擇分類</h2>
            <div className="relative group">
                {/* 左箭頭 */}
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/95 hover:bg-white shadow-lg rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 hover:scale-110"
                    aria-label="向左滾動"
                >
                    <svg className="w-6 h-6 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* 分類容器 - 水平滾動 */}
                <div
                    ref={scrollRef}
                    className="flex gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2 px-1"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={`/products?category=${category.handle}`}
                            className="group/card flex-shrink-0 w-[280px] md:w-[300px] relative overflow-hidden rounded-softer aspect-[4/3] shadow-soft hover:shadow-hover transition-all snap-center"
                        >
                            <img
                                src={categoryImages[category.handle] || categoryImages.default}
                                alt={category.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover/card:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                            <div className="absolute bottom-5 left-5">
                                <h3 className="text-white text-xl font-semibold mb-1">{category.name}</h3>
                                <p className="text-white/80 text-sm">{categoryDescriptions[category.handle] || categoryDescriptions.default}</p>
                            </div>
                            <div className="absolute top-4 right-4 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm opacity-0 group-hover/card:opacity-100 transition-opacity">
                                瀏覽更多 →
                            </div>
                        </Link>
                    ))}
                </div>

                {/* 右箭頭 */}
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/95 hover:bg-white shadow-lg rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 hover:scale-110"
                    aria-label="向右滾動"
                >
                    <svg className="w-6 h-6 text-text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            {/* 手機版滑動提示 */}
            <p className="text-center text-text-muted text-sm mt-4 md:hidden">← 左右滑動查看更多 →</p>
        </section>
    );
}
