import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-navy text-gray-300 border-t border-navy-light pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand & Mission (Spans 2 columns) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-accent flex items-center justify-center text-navy shadow-md">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <span className="text-xl font-extrabold tracking-wider text-white">
                VOLT<span className="text-accent">MART</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              Your trusted destination for premium electronics, cutting-edge laptops, high-fidelity audio, and modern smart home gadgets. Built for speed, reliability, and precision.
            </p>

            {/* Architecture note for DevOps / Future Microservices */}
            <div className="p-3 bg-navy-light/60 rounded-xl border border-white/5 text-xs text-gray-300">
              <div className="flex items-center gap-1.5 text-accent font-semibold mb-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                <span>DevOps Architecture Ready</span>
              </div>
              <span>Prepared for Node.js API Gateway, Product Service, Customer Service, and Order Service microservices.</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Shop & Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-accent transition-colors">Home Page</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-accent transition-colors">All Electronics</Link>
              </li>
              <li>
                <Link to="/products?category=Audio" className="hover:text-accent transition-colors">Wireless Audio</Link>
              </li>
              <li>
                <Link to="/products?category=Laptops%20%26%20Computers" className="hover:text-accent transition-colors">Laptops & PCs</Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-accent transition-colors">View Cart</Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-accent">✓</span> 30-Day Easy Returns
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">✓</span> 2-Year Full Warranty
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">✓</span> Free Express Delivery
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">✓</span> 24/7 Tech Assistance
              </li>
              <li className="text-gray-400 pt-1">
                Email: support@voltmart.com
              </li>
            </ul>
          </div>

          {/* Newsletter / Stay Connected */}
          <div>
            <h3 className="text-white text-sm font-semibold uppercase tracking-wider mb-4">
              Get Tech Deals
            </h3>
            <p className="text-xs text-gray-400 mb-3">
              Subscribe for exclusive flash sales, product launches, and coupons.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to VoltMart tech deals!'); }} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                className="w-full bg-navy-light text-white text-xs rounded-lg px-3 py-2 border border-white/10 focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent-hover text-navy text-xs font-bold py-2 px-3 rounded-lg transition-colors duration-200"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar: Copyright & badges */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} VoltMart Electronics Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-gray-200 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-200 transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-200 transition-colors cursor-pointer">Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
