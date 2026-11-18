import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMobileMenuOpen(false);
    }
  };

  const navLinkClasses = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-accent font-semibold' : 'text-gray-200 hover:text-accent'
    }`;

  const mobileNavLinkClasses = ({ isActive }) =>
    `block px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
      isActive ? 'bg-navy-light text-accent' : 'text-gray-200 hover:bg-navy-light hover:text-white'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-navy text-white shadow-lg border-b border-navy-light">
      {/* Top micro-announcement banner */}
      <div className="bg-navy-dark text-xs py-1.5 px-4 text-center border-b border-white/10 hidden sm:block">
        <span className="text-gray-300">
          ⚡ Free Express Shipping on orders over $50 | 2-Year Full Hardware Warranty
        </span>
      </div>

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-4">
          {/* Logo / Brand Name */}
          <Link
            to="/"
            className="flex items-center gap-2.5 text-xl sm:text-2xl font-extrabold tracking-tight group"
          >
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-navy shadow-md transform group-hover:scale-105 transition-transform duration-200">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="leading-none text-white tracking-wider">
                VOLT<span className="text-accent">MART</span>
              </span>
              <span className="text-[10px] text-gray-400 font-normal tracking-widest uppercase">
                Electronics Store
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={navLinkClasses} end>
              Home
            </NavLink>
            <NavLink to="/products" className={navLinkClasses}>
              Products
            </NavLink>
            <NavLink to="/products?category=Audio" className={navLinkClasses}>
              Audio
            </NavLink>
            <NavLink to="/products?category=Laptops%20%26%20Computers" className={navLinkClasses}>
              Laptops
            </NavLink>
            <NavLink to="/products?category=Smartphones" className={navLinkClasses}>
              Smartphones
            </NavLink>
          </div>

          {/* Desktop Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden lg:flex items-center relative max-w-xs w-full"
          >
            <input
              type="text"
              placeholder="Search tech, laptops, audio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-navy-light text-white text-sm rounded-full pl-4 pr-10 py-2 border border-white/10 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all placeholder-gray-400"
            />
            <button
              type="submit"
              className="absolute right-3 text-gray-400 hover:text-accent"
              aria-label="Search"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>
          </form>

          {/* Right Action Icons (Cart & Mobile Menu Button) */}
          <div className="flex items-center gap-3">
            {/* Cart Link with Badge */}
            <Link
              to="/cart"
              className="relative flex items-center gap-2.5 bg-navy-light hover:bg-navy-dark px-3.5 py-2 rounded-xl border border-white/10 hover:border-accent/40 transition-all duration-200 group"
              aria-label="Shopping Cart"
            >
              <div className="relative">
                <svg
                  className="w-6 h-6 text-gray-200 group-hover:text-accent transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2.5 bg-accent text-navy font-bold text-xs rounded-full h-5 w-5 flex items-center justify-center shadow-md animate-pulse">
                    {totalItems}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline text-sm font-medium text-gray-200 group-hover:text-white">
                Cart
              </span>
            </Link>

            {/* Mobile menu toggle button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-300 hover:text-white hover:bg-navy-light focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-navy-light py-4 space-y-3">
            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="px-2 pb-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-navy-light text-white text-sm rounded-lg pl-3 pr-10 py-2 border border-white/10 focus:outline-none focus:border-accent"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-2.5 text-gray-400 hover:text-accent"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              </div>
            </form>

            <div className="space-y-1">
              <NavLink
                to="/"
                className={mobileNavLinkClasses}
                onClick={() => setMobileMenuOpen(false)}
                end
              >
                Home
              </NavLink>
              <NavLink
                to="/products"
                className={mobileNavLinkClasses}
                onClick={() => setMobileMenuOpen(false)}
              >
                All Products
              </NavLink>
              <NavLink
                to="/products?category=Audio"
                className={mobileNavLinkClasses}
                onClick={() => setMobileMenuOpen(false)}
              >
                Audio
              </NavLink>
              <NavLink
                to="/products?category=Laptops%20%26%20Computers"
                className={mobileNavLinkClasses}
                onClick={() => setMobileMenuOpen(false)}
              >
                Laptops & Computers
              </NavLink>
              <NavLink
                to="/products?category=Smartphones"
                className={mobileNavLinkClasses}
                onClick={() => setMobileMenuOpen(false)}
              >
                Smartphones
              </NavLink>
              <NavLink
                to="/cart"
                className={mobileNavLinkClasses}
                onClick={() => setMobileMenuOpen(false)}
              >
                Shopping Cart ({totalItems})
              </NavLink>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
