import Link from 'next/link';
import { Product, ProductCondition } from '@/types/product';
import { formatPrice } from '@/lib/cart';

interface ProductCardProps {
    product: Product;
}

const conditionLabels: Record<ProductCondition, { text: string; color: string }> = {
    'new': { text: '全新', color: 'bg-green-100 text-green-700' },
    'like-new': { text: '近全新', color: 'bg-blue-100 text-blue-700' },
    'good': { text: '良好', color: 'bg-amber-100 text-amber-700' },
    'fair': { text: '尚可', color: 'bg-gray-100 text-gray-600' },
};

export default function ProductCard({ product }: ProductCardProps) {
    const condition = conditionLabels[product.condition];
    const discount = product.originalPrice
        ? Math.round((1 - product.price / product.originalPrice) * 100)
        : 0;

    return (
        <Link href={`/products/${product.id}`} className="block card overflow-hidden group">
            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden bg-primary-100">
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${product.isSold ? 'grayscale' : ''}`}
                />

                {/* SOLD Overlay */}
                {product.isSold && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <span className="bg-black/80 text-white text-lg font-bold px-6 py-2 rounded-soft transform -rotate-12">
                            SOLD
                        </span>
                    </div>
                )}

                {/* Condition Badge */}
                <span className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${condition.color}`}>
                    {condition.text}
                </span>

                {/* Discount Badge */}
                {discount > 0 && !product.isSold && (
                    <span className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-medium bg-rose-gold text-white">
                        -{discount}%
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="p-4">
                {/* Brand */}
                <p className="text-text-muted text-sm mb-1">{product.brand}</p>

                {/* Name */}
                <h3 className="font-medium text-text-primary mb-2 line-clamp-2 group-hover:text-rose-gold transition-colors">
                    {product.name}
                </h3>

                {/* Size & Color */}
                <div className="flex items-center gap-2 text-sm text-text-secondary mb-3">
                    <span className="px-2 py-0.5 bg-primary-100 rounded">{product.size}</span>
                    <span className="px-2 py-0.5 bg-primary-100 rounded">{product.color}</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2">
                    <span className="text-lg font-semibold text-rose-gold">
                        {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                        <span className="text-sm text-text-muted line-through">
                            {formatPrice(product.originalPrice)}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}
