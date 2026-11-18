import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';
import { productCategories } from '../data/products';


export default function HomePage() {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            setLoading(true);
            try {
                const allProducts = await fetchProducts();
                // Filter featured products or take the first 4 top products
                const featured = allProducts.filter((p) => p.isFeatured).slice(0, 4);
                setFeaturedProducts(featured.length > 0 ? featured : allProducts.slice(0, 4));
            } catch (err) {
                console.error('Failed to load featured products', err);
            } finally {
                setLoading(false);
            }
        }
        loadData();
    }, []);

    return (
        <div className="space-y-16 pb-16">
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-navy text-white rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 shadow-2xl border border-navy-light">
                {/* Ambient background glow */}
                <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-1/3 -mb-16 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-24 lg:py-28 flex flex-col lg:flex-row items-center gap-12 justify-between">
                    {/* Left Text Column */}
                    <div className="max-w-xl text-center lg:text-left space-y-6">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/30 text-accent text-xs font-bold uppercase tracking-wider">
                            <span>⚡ Spring Tech Fest 2026</span>
                            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
                        </div>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                            Next-Gen Tech, <br />
                            <span className="text-accent underline decoration-accent/40 underline-offset-8">
                                Built For Performance.
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
                            Explore premium noise-canceling audio, high-speed laptops, 5G smartphones, and precision gaming gear engineered for your digital lifestyle.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                            <Link
                                to="/products"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-navy font-extrabold text-base px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
                            >
                                <span>Shop Now</span>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </Link>

                            <Link
                                to="/products?category=Audio"
                                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-navy-light hover:bg-navy-dark border border-white/10 hover:border-accent/40 text-white font-semibold text-base px-6 py-4 rounded-xl transition-all duration-200"
                            >
                                <span>Explore Audio</span>
                            </Link>
                        </div>

                        {/* Quick Metrics */}
                        <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-center lg:text-left">
                            <div>
                                <div className="text-2xl font-extrabold text-white">10K+</div>
                                <div className="text-xs text-gray-400">Happy Customers</div>
                            </div>
                            <div>
                                <div className="text-2xl font-extrabold text-white">2-Yr</div>
                                <div className="text-xs text-gray-400">Store Warranty</div>
                            </div>
                            <div>
                                <div className="text-2xl font-extrabold text-white">99.8%</div>
                                <div className="text-xs text-gray-400">Positive Reviews</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Hero Graphic Showcase */}
                    <div className="w-full lg:max-w-md relative">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 group">
                            <img
                                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80"
                                alt="SonicPro Wireless Headphones"
                                className="w-full h-80 sm:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent opacity-90" />
                            <div className="absolute bottom-5 left-5 right-5 text-white">
                                <span className="bg-accent text-navy text-[10px] font-black uppercase px-2.5 py-1 rounded-md">
                                    Spotlight Deal
                                </span>
                                <h3 className="text-xl font-bold mt-2">SonicPro ANC Wireless</h3>
                                <p className="text-xs text-gray-300 mt-0.5">40-Hour Battery • Studio Sound</p>
                                <div className="mt-2 text-lg font-extrabold text-accent">
                                    $249.99 <span className="text-xs text-gray-400 line-through">$299.99</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust & Guarantee Badges */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-accent-light text-accent flex items-center justify-center flex-shrink-0">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-navy text-sm">Free Express Shipping</h4>
                            <p className="text-xs text-slate-muted mt-1 leading-relaxed">
                                Enjoy free delivery across the nation on all qualifying orders over $50.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-green-50 text-success flex items-center justify-center flex-shrink-0">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-navy text-sm">2-Year Full Warranty</h4>
                            <p className="text-xs text-slate-muted mt-1 leading-relaxed">
                                Every gadget comes backed with our certified repair or replacement protection.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-navy text-sm">30-Day Money Back</h4>
                            <p className="text-xs text-slate-muted mt-1 leading-relaxed">
                                Hassle-free returns and instant store credits if you are not 100% satisfied.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center flex-shrink-0">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        </div>
                        <div>
                            <h4 className="font-bold text-navy text-sm">24/7 Tech Support</h4>
                            <p className="text-xs text-slate-muted mt-1 leading-relaxed">
                                Dedicated electronics support engineers ready to help with setup and queries.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Category Pills Navigation */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row items-baseline justify-between mb-6">
                    <div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-navy">Shop by Category</h2>
                        <p className="text-xs sm:text-sm text-slate-muted mt-1">Browse our hand-picked electronics collections</p>
                    </div>
                    <Link to="/products" className="text-sm font-bold text-accent hover:text-accent-hover flex items-center gap-1 mt-2 sm:mt-0">
                        View All Categories &rarr;
                    </Link>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4">
                    {productCategories.filter(c => c !== 'All').map((cat) => (
                        <Link
                            key={cat}
                            to={`/products?category=${encodeURIComponent(cat)}`}
                            className="bg-white hover:bg-navy hover:text-white p-4 rounded-xl border border-gray-100 shadow-sm text-center transition-all duration-200 group flex flex-col items-center justify-center gap-2"
                        >
                            <div className="w-10 h-10 rounded-lg bg-gray-50 group-hover:bg-navy-light text-navy group-hover:text-accent flex items-center justify-center transition-colors">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <span className="text-xs font-bold text-navy group-hover:text-white">
                                {cat}
                            </span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-accent">Editor's Choice</div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-navy mt-1">Featured Products</h2>
                    </div>
                    <Link
                        to="/products"
                        className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-navy hover:text-accent transition-colors"
                    >
                        <span>See All Products</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="bg-white rounded-2xl p-4 h-80 animate-pulse border border-gray-100" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}

                <div className="mt-8 text-center sm:hidden">
                    <Link
                        to="/products"
                        className="inline-block w-full bg-navy text-white font-bold py-3 px-6 rounded-xl text-sm"
                    >
                        See All Products ({featuredProducts.length})
                    </Link>
                </div>
            </section>

            {/* Promotional Banner */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-gradient-to-r from-navy to-navy-dark text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-navy-light flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="space-y-3 text-center md:text-left">
                        <span className="bg-accent text-navy text-xs font-black uppercase px-3 py-1 rounded-md">
                            Special Offer
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-extrabold">
                            Save up to 35% on high-performance laptops & PCs
                        </h3>
                        <p className="text-sm text-gray-300 max-w-lg">
                            Upgrade your workstation today with blazing fast NVMe SSD storage and multi-core processors. Limited inventory available.
                        </p>
                    </div>
                    <Link
                        to="/products?category=Laptops%20%26%20Computers"
                        className="flex-shrink-0 bg-accent hover:bg-accent-hover text-navy font-extrabold px-8 py-3.5 rounded-xl transition-all duration-200 shadow-md"
                    >
                        Upgrade Now
                    </Link>
                </div>
            </section>
        </div>
    );
}
