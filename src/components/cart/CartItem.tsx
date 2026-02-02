'use client';

import { formatPrice } from '@/lib/cart';
import { useCart } from '@/contexts/CartContext';

interface CartItemProps {
    item: {
        id: string;
        title: string;
        subtitle: string | null;
        thumbnail: string | null;
        quantity: number;
        unit_price: number;
        total: number;
    };
}

export default function CartItem({ item }: CartItemProps) {
    const { updateItemQuantity, removeItem, isLoading } = useCart();

    const handleQuantityChange = (delta: number) => {
        const newQuantity = item.quantity + delta;
        if (newQuantity <= 0) {
            removeItem(item.id);
        } else {
            updateItemQuantity(item.id, newQuantity);
        }
    };

    return (
        <div className="flex gap-4 py-4 border-b border-primary-200 last:border-0">
            {/* 商品圖片 */}
            <div className="w-20 h-20 rounded-soft overflow-hidden bg-primary-100 flex-shrink-0">
                {item.thumbnail ? (
                    <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-text-muted">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                )}
            </div>

            {/* 商品資訊 */}
            <div className="flex-1 min-w-0">
                <h3 className="font-medium text-text-primary truncate">{item.title}</h3>
                {item.subtitle && (
                    <p className="text-sm text-text-muted truncate">{item.subtitle}</p>
                )}
                <p className="text-rose-gold font-medium mt-1">
                    {formatPrice(item.unit_price)}
                </p>

                {/* 數量控制 */}
                <div className="flex items-center gap-2 mt-2">
                    <button
                        onClick={() => handleQuantityChange(-1)}
                        disabled={isLoading}
                        className="w-7 h-7 rounded-full border border-primary-300 flex items-center justify-center text-text-secondary hover:border-rose-gold hover:text-rose-gold transition-colors disabled:opacity-50"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                    </button>
                    <span className="w-8 text-center text-text-primary font-medium">
                        {item.quantity}
                    </span>
                    <button
                        onClick={() => handleQuantityChange(1)}
                        disabled={isLoading}
                        className="w-7 h-7 rounded-full border border-primary-300 flex items-center justify-center text-text-secondary hover:border-rose-gold hover:text-rose-gold transition-colors disabled:opacity-50"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </button>

                    {/* 刪除按鈕 */}
                    <button
                        onClick={() => removeItem(item.id)}
                        disabled={isLoading}
                        className="ml-auto text-red-400 hover:text-red-500 transition-colors disabled:opacity-50"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
}
