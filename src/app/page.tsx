import Link from 'next/link';
import Carousel from '@/components/ui/Carousel';
import ProductCard from '@/components/ui/ProductCard';
import { mockCarouselItems, getFeaturedProducts } from '@/data/mockProducts';

export default function HomePage() {
    const featuredProducts = getFeaturedProducts();

    return (
        <div className="animate-fade-in">
            {/* Hero Carousel Section */}
            <section className="container-custom py-6 md:py-10">
                <Carousel items={mockCarouselItems} autoPlayInterval={5000} />
            </section>

            {/* Category Section */}
            <section className="container-custom py-10 md:py-16">
                <h2 className="section-title text-center">選擇分類</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                    {/* Tops Category */}
                    <Link
                        href="/products?category=tops"
                        className="group relative overflow-hidden rounded-softer aspect-[4/3] shadow-soft hover:shadow-hover transition-all"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1617331140180-e8262094733a?w=800&h=600&fit=crop"
                            alt="上著"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                        <div className="absolute bottom-6 left-6">
                            <h3 className="text-white text-2xl font-semibold mb-1">上著</h3>
                            <p className="text-white/80 text-sm">胸罩、運動內衣</p>
                        </div>
                        <div className="absolute top-4 right-4 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
                            瀏覽更多 →
                        </div>
                    </Link>

                    {/* Bottoms Category */}
                    <Link
                        href="/products?category=bottoms"
                        className="group relative overflow-hidden rounded-softer aspect-[4/3] shadow-soft hover:shadow-hover transition-all"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1609505848912-b7c3b8b4beda?w=800&h=600&fit=crop"
                            alt="下著"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                        <div className="absolute bottom-6 left-6">
                            <h3 className="text-white text-2xl font-semibold mb-1">下著</h3>
                            <p className="text-white/80 text-sm">內褲、高腰褲</p>
                        </div>
                        <div className="absolute top-4 right-4 px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm">
                            瀏覽更多 →
                        </div>
                    </Link>
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="bg-white py-12 md:py-20">
                <div className="container-custom">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="section-title mb-0">精選商品</h2>
                        <Link
                            href="/products"
                            className="text-rose-gold hover:text-rose-dark font-medium flex items-center gap-1 group"
                        >
                            查看全部
                            <svg
                                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section className="container-custom py-12 md:py-20">
                <div className="bg-primary-200 rounded-softer p-8 md:p-12 text-center max-w-3xl mx-auto">
                    <h2 className="text-2xl md:text-3xl font-semibold text-text-primary mb-4">
                        為什麼選擇 Linger？
                    </h2>
                    <p className="text-text-secondary leading-relaxed mb-8">
                        我們相信每件內衣都承載著獨特的故事。Linger 嚴選品質良好的二手內衣，
                        讓時尚與環保並行，為您的衣櫃增添溫柔選擇。
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white rounded-soft p-6 shadow-soft">
                            <div className="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-6 h-6 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="font-semibold text-text-primary mb-2">品質保證</h3>
                            <p className="text-sm text-text-secondary">每件商品皆經嚴格檢查</p>
                        </div>
                        <div className="bg-white rounded-soft p-6 shadow-soft">
                            <div className="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-6 h-6 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <h3 className="font-semibold text-text-primary mb-2">價格實惠</h3>
                            <p className="text-sm text-text-secondary">精品內衣平民價格</p>
                        </div>
                        <div className="bg-white rounded-soft p-6 shadow-soft">
                            <div className="w-12 h-12 bg-primary-200 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-6 h-6 text-rose-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </div>
                            <h3 className="font-semibold text-text-primary mb-2">永續時尚</h3>
                            <p className="text-sm text-text-secondary">環保愛地球的選擇</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
