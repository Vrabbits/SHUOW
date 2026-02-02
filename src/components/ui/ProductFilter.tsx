'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Category } from '@/lib/categories';

interface ProductFilterProps {
    categories: Category[];
    activeCategory: string;
}

export default function ProductFilter({ categories, activeCategory }: ProductFilterProps) {
    const router = useRouter();

    // 建立完整的分類列表（包含 "all"）
    const allCategories = [{ id: 'all', name: '全部', handle: 'all' }, ...categories];

    // 找到目前分類的索引
    const currentIndex = allCategories.findIndex(
        (cat) => cat.handle === activeCategory
    );

    // 切換到上一個/下一個分類
    const navigateCategory = (direction: 'prev' | 'next') => {
        let newIndex: number;
        if (direction === 'prev') {
            newIndex = currentIndex <= 0 ? allCategories.length - 1 : currentIndex - 1;
        } else {
            newIndex = currentIndex >= allCategories.length - 1 ? 0 : currentIndex + 1;
        }

        const newCategory = allCategories[newIndex];
        if (newCategory.handle === 'all') {
            router.push('/products');
        } else {
            router.push(`/products?category=${newCategory.handle}`);
        }
    };

    // 取得目前分類名稱（用於顯示）
    const currentCategoryName = allCategories[currentIndex]?.name || '全部';

    return (
        <div className="mb-10">
            {/* 分類導航 - 左右切換 */}
            <div className="flex items-center justify-center gap-4 mb-6">
                {/* 左箭頭 - 上一個分類 */}
                <button
                    onClick={() => navigateCategory('prev')}
                    className="w-12 h-12 rounded-full bg-white border-2 border-primary-300 flex items-center justify-center hover:border-rose-gold hover:text-rose-gold hover:bg-primary-100 transition-all shadow-sm"
                    aria-label="上一個分類"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>

                {/* 目前分類顯示 */}
                <div className="text-center min-w-[120px]">
                    <span className="text-2xl font-semibold text-text-primary">{currentCategoryName}</span>
                    <p className="text-sm text-text-muted mt-1">
                        {currentIndex + 1} / {allCategories.length}
                    </p>
                </div>

                {/* 右箭頭 - 下一個分類 */}
                <button
                    onClick={() => navigateCategory('next')}
                    className="w-12 h-12 rounded-full bg-white border-2 border-primary-300 flex items-center justify-center hover:border-rose-gold hover:text-rose-gold hover:bg-primary-100 transition-all shadow-sm"
                    aria-label="下一個分類"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>
            </div>

            {/* 分類按鈕列表 - 快速跳轉 */}
            <div className="flex flex-wrap justify-center gap-2">
                {allCategories.map((category) => (
                    <Link
                        key={category.id}
                        href={category.handle === 'all' ? '/products' : `/products?category=${category.handle}`}
                        className={`px-5 py-2 rounded-full font-medium transition-all duration-200 text-sm ${activeCategory === category.handle
                                ? 'bg-rose-gold text-white shadow-soft'
                                : 'bg-white text-text-secondary border border-primary-300 hover:border-rose-gold hover:text-rose-gold'
                            }`}
                    >
                        {category.name}
                    </Link>
                ))}
            </div>
        </div>
    );
}

