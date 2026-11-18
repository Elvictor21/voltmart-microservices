import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { fetchProductById, fetchProducts } from '../services/api';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('features'); // 'features' | 'specs'

  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      setQuantity(1); // Reset quantity when switching products
      try {
        const item = await fetchProductById(id);
        setProduct(item);

        if (item) {
          // Fetch related products from the same category
          const all = await fetchProducts();
          const related = all
            .filter((p) => p.category === item.category && p.id !== item.id)
            .slice(0, 3);
          setRelatedProducts(related);
        }
      } catch (err) {
        console.error('Error fetching product details:', err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
    // Scroll to top on id change
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  const incrementQty = () => setQuantity((prev) => prev + 1);
  const decrementQty = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-sm animate-pulse space-y-8">
          <div className="h-6 bg-gray-200 rounded w-1/4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="h-96 bg-gray-200 rounded-2xl" />
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4" />
              <div className="h-6 bg-gray-200 rounded w-1/3" />
              <div className="h-24 bg-gray-200 rounded" />
              <div className="h-12 bg-gray-200 rounded w-1/2" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="bg-white rounded-3xl p-12 max-w-lg mx-auto border border-gray-100 shadow-sm space-y-4">
          <h2 className="text-2xl font-bold text-navy">Product Not Found</h2>
          <p className="text-sm text-slate-muted">
            The electronics item you are looking for does not exist or may have been discontinued.
          </p>
          <Link
            to="/products"
            className="inline-block bg-accent hover:bg-accent-hover text-navy font-bold px-6 py-3 rounded-xl transition-colors"
          >
            Back to Products Catalog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center text-xs sm:text-sm text-slate-muted gap-2">
        <Link to="/" className="hover:text-navy">Home</Link>
        <span>/</span>
        <Link to="/products" className="hover:text-navy">Products</Link>
        <span>/</span>
        <Link
          to={`/products?category=${encodeURIComponent(product.category)}`}
          className="hover:text-navy"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-navy font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main Product Showcase Box */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-gray-100 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          
          {/* Product Large Image with Badges */}
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&auto=format&fit=crop&q=80';
                }}
              />
              <span className="absolute top-4 left-4 bg-navy text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow">
                {product.category}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="absolute top-4 right-4 bg-red-500 text-white text-xs font-extrabold px-3 py-1 rounded-full shadow">
                  Save ${(product.originalPrice - product.price).toFixed(0)}
                </span>
              )}
            </div>

            {/* Back button */}
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-muted hover:text-navy transition-colors pt-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Back to Previous Page</span>
            </button>
          </div>

          {/* Product Detail Info & Actions */}
          <div className="space-y-6">
            <div>
              {/* Ratings */}
              <div className="flex items-center gap-2 mb-2">
                <div className="flex text-amber-400 text-base">
                  {'★'.repeat(Math.floor(product.rating))}
                  {product.rating % 1 !== 0 ? '½' : ''}
                </div>
                <span className="text-sm font-bold text-navy">{product.rating}</span>
                <span className="text-xs text-slate-muted">
                  ({product.reviewsCount} customer reviews)
                </span>
                <span className="text-gray-300">|</span>
                <span className="text-xs font-bold text-success flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                  In Stock ({product.stockCount} units available)
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl font-extrabold text-navy leading-tight">
                {product.name}
              </h1>
            </div>

            {/* Pricing Section */}
            <div className="p-4 rounded-2xl bg-page border border-gray-100 flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-extrabold text-navy">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-slate-muted line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              <span className="text-xs font-bold text-success bg-green-100 px-2.5 py-1 rounded-md ml-auto">
                Free Express Delivery
              </span>
            </div>

            {/* Overview text */}
            <p className="text-sm text-slate-muted leading-relaxed">
              {product.description}
            </p>

            {/* Quantity Selector and Add to Cart Action */}
            <div className="pt-2 space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                {/* Quantity Controls */}
                <div className="flex items-center justify-between sm:justify-start border border-gray-200 rounded-xl bg-page p-1 max-w-[150px]">
                  <button
                    onClick={decrementQty}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-white hover:bg-gray-100 text-navy font-bold text-lg transition-colors shadow-sm"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-navy font-bold text-base">
                    {quantity}
                  </span>
                  <button
                    onClick={incrementQty}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-white hover:bg-gray-100 text-navy font-bold text-lg transition-colors shadow-sm"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Primary Add to Cart CTA */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-navy font-extrabold text-base py-3.5 px-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 transform active:scale-98"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2.5"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  <span>Add to Cart • ${(product.price * quantity).toFixed(2)}</span>
                </button>
              </div>

              {/* View Cart shortcut */}
              <Link
                to="/cart"
                className="block text-center text-xs font-bold text-navy hover:text-accent transition-colors py-1"
              >
                Or view items already in your shopping cart &rarr;
              </Link>
            </div>

            {/* Tabs for Features & Specs */}
            <div className="pt-6 border-t border-gray-100">
              <div className="flex items-center gap-6 border-b border-gray-100 pb-3">
                <button
                  onClick={() => setActiveTab('features')}
                  className={`text-sm font-bold pb-2 transition-colors relative ${
                    activeTab === 'features'
                      ? 'text-navy border-b-2 border-accent'
                      : 'text-slate-muted hover:text-navy'
                  }`}
                >
                  Key Highlights
                </button>
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`text-sm font-bold pb-2 transition-colors relative ${
                    activeTab === 'specs'
                      ? 'text-navy border-b-2 border-accent'
                      : 'text-slate-muted hover:text-navy'
                  }`}
                >
                  Technical Specifications
                </button>
              </div>

              <div className="pt-4">
                {activeTab === 'features' && (
                  <ul className="space-y-2.5">
                    {product.features?.map((feat, index) => (
                      <li key={index} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-muted">
                        <span className="w-5 h-5 rounded-full bg-accent-light text-navy font-bold flex items-center justify-center flex-shrink-0 text-xs mt-0.5">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {activeTab === 'specs' && product.specs && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    {Object.entries(product.specs).map(([key, val]) => (
                      <div key={key} className="bg-page p-3 rounded-xl border border-gray-100">
                        <span className="block text-slate-muted text-[11px] font-semibold uppercase">{key}</span>
                        <span className="font-bold text-navy mt-0.5 block">{val}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Confidence assurance strip */}
            <div className="pt-4 grid grid-cols-3 gap-2 text-center text-[11px] text-slate-muted">
              <div className="p-2 rounded-lg bg-page">
                <span className="font-bold text-navy block">Fast Dispatch</span>
                Same day packaging
              </div>
              <div className="p-2 rounded-lg bg-page">
                <span className="font-bold text-navy block">2-Year Cover</span>
                Hardware protection
              </div>
              <div className="p-2 rounded-lg bg-page">
                <span className="font-bold text-navy block">Secure Pay</span>
                256-bit encrypted
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-navy">Related Products</h2>
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="text-xs sm:text-sm font-bold text-accent hover:text-accent-hover"
            >
              More in {product.category} &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
