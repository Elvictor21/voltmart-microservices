import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';
import { productCategories } from '../data/products';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');

  // Category and Search query from URL or state
  const currentCategory = searchParams.get('category') || 'All';
  const currentSearch = searchParams.get('search') || '';

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      try {
        const data = await fetchProducts(currentCategory);
        setProducts(data);
      } catch (err) {
        console.error('Failed to fetch products', err);
      } finally {
        setLoading(false);
      }
    }
    loadProducts();
  }, [currentCategory]);

  // Handle Category selection
  const handleCategoryChange = (category) => {
    const newParams = new URLSearchParams(searchParams);
    if (category === 'All') {
      newParams.delete('category');
    } else {
      newParams.set('category', category);
    }
    setSearchParams(newParams);
  };

  // Handle Search input
  const handleSearchChange = (e) => {
    const val = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (val.trim()) {
      newParams.set('search', val);
    } else {
      newParams.delete('search');
    }
    setSearchParams(newParams);
  };

  const handleClearFilters = () => {
    setSearchParams({});
  };

  // Filter & Sort Logic
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Filter by search query across name, description, and specs
    if (currentSearch.trim()) {
      const q = currentSearch.toLowerCase();
      result = result.filter(
        (p) =>
          p.name?.toLowerCase().includes(q) ||
          p.shortDescription?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q)
      );
    }

    // Sort
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }

    return result;
  }, [products, currentSearch, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-navy">Electronics Catalog</h1>
            <p className="text-sm text-slate-muted mt-1">
              Showing {filteredAndSortedProducts.length} high-performance tech products
            </p>
          </div>

          {/* Search bar inside header */}
          <div className="w-full md:w-80 relative">
            <input
              type="text"
              placeholder="Search by model or keyword..."
              value={currentSearch}
              onChange={handleSearchChange}
              className="w-full bg-page border border-gray-200 text-navy text-sm rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent"
            />
            <svg
              className="w-5 h-5 text-gray-400 absolute left-3 top-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {currentSearch && (
              <button
                onClick={() => {
                  const newParams = new URLSearchParams(searchParams);
                  newParams.delete('search');
                  setSearchParams(newParams);
                }}
                className="absolute right-3 top-2.5 text-gray-400 hover:text-navy text-sm font-bold"
              >
                &times;
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 pt-6 border-t border-gray-100 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <span className="text-xs font-bold text-navy uppercase tracking-wider mr-2 hidden sm:inline">
            Category:
          </span>
          {productCategories.map((cat) => {
            const isSelected = currentCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`flex-shrink-0 text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl transition-all duration-200 ${isSelected
                    ? 'bg-navy text-accent shadow-sm'
                    : 'bg-page hover:bg-gray-200 text-navy'
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Bar: Active Filters & Sorting */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Active tags */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="text-slate-muted">Filters:</span>
          {currentCategory !== 'All' && (
            <span className="inline-flex items-center gap-1 bg-white border border-gray-200 text-navy font-semibold px-2.5 py-1 rounded-lg">
              Category: {currentCategory}
              <button
                onClick={() => handleCategoryChange('All')}
                className="text-gray-400 hover:text-red-500 font-bold ml-1"
              >
                &times;
              </button>
            </span>
          )}
          {currentSearch && (
            <span className="inline-flex items-center gap-1 bg-white border border-gray-200 text-navy font-semibold px-2.5 py-1 rounded-lg">
              Search: "{currentSearch}"
              <button
                onClick={() => {
                  const newParams = new URLSearchParams(searchParams);
                  newParams.delete('search');
                  setSearchParams(newParams);
                }}
                className="text-gray-400 hover:text-red-500 font-bold ml-1"
              >
                &times;
              </button>
            </span>
          )}
          {(currentCategory !== 'All' || currentSearch) && (
            <button
              onClick={handleClearFilters}
              className="text-xs font-bold text-accent hover:underline ml-2"
            >
              Reset All
            </button>
          )}
        </div>

        {/* Sort by dropdown */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <label htmlFor="sort" className="text-xs font-semibold text-slate-muted whitespace-nowrap">
            Sort by:
          </label>
          <select
            id="sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-gray-200 text-navy text-xs sm:text-sm font-semibold rounded-xl px-3 py-2 focus:outline-none focus:border-accent"
          >
            <option value="featured">Featured Picks</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Product Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-4 h-96 animate-pulse border border-gray-100"
            />
          ))}
        </div>
      ) : filteredAndSortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredAndSortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        /* Empty Search/Filter State */
        <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm max-w-lg mx-auto">
          <div className="w-16 h-16 bg-accent-light text-navy rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-navy">No products found</h3>
          <p className="text-sm text-slate-muted mt-2">
            We couldn't find any electronics matching your current search or category filter.
          </p>
          <button
            onClick={handleClearFilters}
            className="mt-6 bg-accent hover:bg-accent-hover text-navy font-bold text-sm px-6 py-2.5 rounded-xl shadow transition-colors"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
