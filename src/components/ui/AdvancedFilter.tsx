'use client';

import { useState } from 'react';
import { ProductCondition, ProductCategory } from '@/types/product';

interface FilterState {
    category: string;
    cup: string;        // 罩杯（上著專用）
    band: string;       // 下圍（上著專用）
    size: string;       // 一般尺寸（其他分類用）
    condition: string;
    color: string;
    sort: string;
}

interface AdvancedFilterProps {
    initialFilters: FilterState;
    onFilterChange: (filters: FilterState) => void;
    activeCategory: string; // 當前分類
}

// 上著專用：罩杯尺寸
const cupSizes = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
// 上著專用：下圍尺寸
const bandSizes = ['65', '70', '75', '80', '85', '90'];
// 通用尺寸（下著、泳衣、連身式）
const generalSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '均碼'];
// 襪子尺寸
const sockSizes = ['S', 'M', 'L', '均碼'];

const conditions: { value: ProductCondition | ''; label: string }[] = [
    { value: '', label: '全部' },
    { value: 'new', label: '全新' },
    { value: 'like-new', label: '近全新' },
    { value: 'good', label: '良好' },
    { value: 'fair', label: '尚可' },
];

const colors = [
    { value: '', label: '全部' },
    { value: '黑', label: '黑色' },
    { value: '白', label: '白色' },
    { value: '膚', label: '膚色' },
    { value: '粉', label: '粉色' },
    { value: '紅', label: '紅色' },
    { value: '藍', label: '藍色' },
    { value: '其他', label: '其他' },
];

const sortOptions = [
    { value: 'newest', label: '最新上架' },
    { value: 'price-asc', label: '價格由低到高' },
    { value: 'price-desc', label: '價格由高到低' },
];

// 根據分類返回適用的尺寸選項
function getSizeOptionsForCategory(category: string): string[] {
    switch (category) {
        case 'socks':
            return sockSizes;
        case 'bottoms':
        case 'swimwear':
        case 'bodysuits':
            return generalSizes;
        default:
            return generalSizes;
    }
}

// 判斷是否為上著分類（需要罩杯/下圍篩選）
function isBraCategory(category: string): boolean {
    return category === 'tops' || category === 'all';
}

export default function AdvancedFilter({ initialFilters, onFilterChange, activeCategory }: AdvancedFilterProps) {
    const [filters, setFilters] = useState<FilterState>(initialFilters);
    const [isExpanded, setIsExpanded] = useState(false);

    const showBraFilters = isBraCategory(activeCategory);
    const sizeOptions = getSizeOptionsForCategory(activeCategory);

    const updateFilter = (key: keyof FilterState, value: string) => {
        const newFilters = { ...filters, [key]: value };
        setFilters(newFilters);
        onFilterChange(newFilters);
    };

    const clearFilters = () => {
        const cleared: FilterState = {
            category: filters.category,
            cup: '',
            band: '',
            size: '',
            condition: '',
            color: '',
            sort: 'newest',
        };
        setFilters(cleared);
        onFilterChange(cleared);
    };

    const hasActiveFilters = filters.cup || filters.band || filters.size || filters.condition || filters.color;

    return (
        <div className="bg-white rounded-softer shadow-soft p-4 mb-6">
            {/* 排序與展開按鈕 */}
            <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="flex items-center gap-3">
                    <label className="text-sm text-text-secondary whitespace-nowrap">排序：</label>
                    <select
                        value={filters.sort}
                        onChange={(e) => updateFilter('sort', e.target.value)}
                        className="input-field py-2 text-sm min-w-[140px]"
                    >
                        {sortOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-2 text-sm text-rose-gold hover:text-rose-gold/80 transition-colors"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                    </svg>
                    進階篩選
                    {hasActiveFilters && (
                        <span className="bg-rose-gold text-white text-xs px-2 py-0.5 rounded-full">
                            已篩選
                        </span>
                    )}
                    <svg
                        className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>
            </div>

            {/* 展開的篩選區 */}
            {isExpanded && (
                <div className="mt-4 pt-4 border-t border-primary-200 animate-fade-in">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {/* 上著專用：罩杯篩選 */}
                        {showBraFilters && (
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-2">罩杯</label>
                                <div className="flex flex-wrap gap-1">
                                    <button
                                        onClick={() => updateFilter('cup', '')}
                                        className={`px-3 py-1 rounded-full text-sm transition-colors ${!filters.cup
                                            ? 'bg-rose-gold text-white'
                                            : 'bg-primary-100 text-text-secondary hover:bg-primary-200'
                                            }`}
                                    >
                                        全部
                                    </button>
                                    {cupSizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => updateFilter('cup', size)}
                                            className={`px-3 py-1 rounded-full text-sm transition-colors ${filters.cup === size
                                                ? 'bg-rose-gold text-white'
                                                : 'bg-primary-100 text-text-secondary hover:bg-primary-200'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 上著專用：下圍篩選 */}
                        {showBraFilters && (
                            <div>
                                <label className="block text-sm font-medium text-text-secondary mb-2">下圍</label>
                                <div className="flex flex-wrap gap-1">
                                    <button
                                        onClick={() => updateFilter('band', '')}
                                        className={`px-3 py-1 rounded-full text-sm transition-colors ${!filters.band
                                            ? 'bg-rose-gold text-white'
                                            : 'bg-primary-100 text-text-secondary hover:bg-primary-200'
                                            }`}
                                    >
                                        全部
                                    </button>
                                    {bandSizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => updateFilter('band', size)}
                                            className={`px-3 py-1 rounded-full text-sm transition-colors ${filters.band === size
                                                ? 'bg-rose-gold text-white'
                                                : 'bg-primary-100 text-text-secondary hover:bg-primary-200'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 其他分類：一般尺寸篩選 */}
                        {!showBraFilters && (
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-text-secondary mb-2">尺寸</label>
                                <div className="flex flex-wrap gap-1">
                                    <button
                                        onClick={() => updateFilter('size', '')}
                                        className={`px-3 py-1 rounded-full text-sm transition-colors ${!filters.size
                                            ? 'bg-rose-gold text-white'
                                            : 'bg-primary-100 text-text-secondary hover:bg-primary-200'
                                            }`}
                                    >
                                        全部
                                    </button>
                                    {sizeOptions.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => updateFilter('size', size)}
                                            className={`px-3 py-1 rounded-full text-sm transition-colors ${filters.size === size
                                                ? 'bg-rose-gold text-white'
                                                : 'bg-primary-100 text-text-secondary hover:bg-primary-200'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* 衣況 */}
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-2">衣況</label>
                            <select
                                value={filters.condition}
                                onChange={(e) => updateFilter('condition', e.target.value)}
                                className="input-field py-2 text-sm w-full"
                            >
                                {conditions.map((c) => (
                                    <option key={c.value} value={c.value}>
                                        {c.label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* 顏色 */}
                        <div>
                            <label className="block text-sm font-medium text-text-secondary mb-2">顏色</label>
                            <select
                                value={filters.color}
                                onChange={(e) => updateFilter('color', e.target.value)}
                                className="input-field py-2 text-sm w-full"
                            >
                                {colors.map((c) => (
                                    <option key={c.value} value={c.value}>
                                        {c.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* 清除篩選 */}
                    {hasActiveFilters && (
                        <div className="mt-4 flex justify-end">
                            <button
                                onClick={clearFilters}
                                className="text-sm text-text-muted hover:text-rose-gold transition-colors"
                            >
                                清除所有篩選
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export type { FilterState };
