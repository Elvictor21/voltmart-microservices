import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, 1);
    };

    return (
        <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden relative">
            {/* Category & Discount Badges */}
            <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 items-start">
                <span className="bg-navy/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {product.category}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                    <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
                        Save ${(product.originalPrice - product.price).toFixed(0)}
                    </span>
                )}
            </div>

            {/* Product Image Link */}
            <Link
                to={`/products/${product.id}`}
                className="block relative bg-gray-50 aspect-video sm:aspect-square overflow-hidden"
            >
                <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    onError={(e) => {
                        // High-contrast clean fallback image if remote link fails
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&auto=format&fit=crop&q=80';
                    }}
                />
            </Link>

            {/* Product Information */}
            <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                    {/* Star Rating & Review Count */}
                    <div className="flex items-center gap-1.5 mb-2">
                        <div className="flex text-amber-400 text-sm">
                            {'★'.repeat(Math.floor(product.rating))}
                            {product.rating % 1 !== 0 ? '½' : ''}
                        </div>
                        <span className="text-xs font-semibold text-navy">
                            {product.rating}
                        </span>
                        <span className="text-xs text-slate-muted">
                            ({product.reviewsCount})
                        </span>
                    </div>

                    {/* Product Title */}
                    <Link
                        to={`/products/${product.id}`}
                        className="block text-navy font-bold text-base sm:text-lg hover:text-accent transition-colors line-clamp-1 mb-1.5"
                        title={product.name}
                    >
                        {product.name}
                    </Link>

                    {/* Short Description */}
                    <p className="text-xs sm:text-sm text-slate-muted line-clamp-2 leading-relaxed mb-4">
                        {product.shortDescription}
                    </p>
                </div>

                {/* Pricing & Add to Cart Action */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                    <div>
                        <div className="text-xs text-slate-muted">Price</div>
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-lg sm:text-xl font-extrabold text-navy">
                                ${product.price.toFixed(2)}
                            </span>
                            {product.originalPrice && (
                                <span className="text-xs text-slate-muted line-through">
                                    ${product.originalPrice.toFixed(2)}
                                </span>
                            )}
                        </div>
                    </div>

                    <button
                        onClick={handleAddToCart}
                        className="flex items-center gap-1.5 bg-accent hover:bg-accent-hover active:scale-95 text-navy font-bold text-xs sm:text-sm px-3.5 py-2.5 rounded-xl transition-all duration-200 shadow-sm hover:shadow"
                        aria-label={`Add ${product.name} to cart`}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                            />
                        </svg>
                        <span>Add</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
