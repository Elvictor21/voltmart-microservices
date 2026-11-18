import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart, subtotal, shipping, tax, total } =
    useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-3xl p-10 sm:p-16 text-center max-w-xl mx-auto border border-gray-100 shadow-sm space-y-6">
          <div className="w-20 h-20 bg-accent-light text-navy rounded-full flex items-center justify-center mx-auto shadow-inner">
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">
              Your Shopping Cart is Empty
            </h1>
            <p className="text-sm text-slate-muted mt-2 max-w-md mx-auto">
              Looks like you haven't added any electronic devices or accessories yet. Explore our catalog to find what you need!
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-navy font-extrabold px-8 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg"
          >
            <span>Start Shopping Now</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-navy">Shopping Cart</h1>
          <p className="text-sm text-slate-muted mt-1">
            Review your selected tech items before checkout
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs font-bold text-red-600 hover:text-red-700 hover:underline flex items-center gap-1 self-start sm:self-auto"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span>Clear Entire Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Cart Items List (Spans 2 columns on desktop) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm divide-y divide-gray-100">
            {cart.map((item) => {
              const { product, quantity } = item;
              const itemTotal = product.price * quantity;

              return (
                <div
                  key={product.id}
                  className="py-6 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  {/* Thumbnail & Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <Link
                      to={`/products/${product.id}`}
                      className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gray-50 overflow-hidden flex-shrink-0 border border-gray-100"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover object-center"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src =
                            'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&auto=format&fit=crop&q=80';
                        }}
                      />
                    </Link>

                    <div className="space-y-1">
                      <span className="text-[11px] font-bold text-accent uppercase tracking-wider">
                        {product.category}
                      </span>
                      <Link
                        to={`/products/${product.id}`}
                        className="block font-bold text-navy text-sm sm:text-base hover:text-accent transition-colors line-clamp-1"
                      >
                        {product.name}
                      </Link>
                      <div className="text-xs text-slate-muted">
                        Unit Price: <span className="font-semibold text-navy">${product.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quantity & Price Controls */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-gray-100">
                    {/* Stepper */}
                    <div className="flex items-center border border-gray-200 rounded-xl bg-page p-1">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-white hover:bg-gray-100 text-navy font-bold text-sm shadow-sm transition-colors"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="w-10 text-center font-bold text-navy text-sm">
                        {quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-white hover:bg-gray-100 text-navy font-bold text-sm shadow-sm transition-colors"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    {/* Total for this line */}
                    <div className="text-right min-w-[80px]">
                      <div className="text-xs text-slate-muted">Total</div>
                      <div className="text-base font-extrabold text-navy">
                        ${itemTotal.toFixed(2)}
                      </div>
                    </div>

                    {/* Remove button */}
                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="p-2 text-gray-400 hover:text-red-600 transition-colors rounded-lg hover:bg-red-50"
                      title="Remove product"
                      aria-label={`Remove ${product.name}`}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Continue Shopping Link */}
          <div className="pt-2">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-navy hover:text-accent transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Continue Shopping for More Electronics</span>
            </Link>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6 sticky top-24">
            <h2 className="text-xl font-extrabold text-navy pb-4 border-b border-gray-100">
              Order Summary
            </h2>

            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between text-slate-muted">
                <span>Subtotal</span>
                <span className="font-semibold text-navy">${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-slate-muted">
                <span>Estimated Tax (8%)</span>
                <span className="font-semibold text-navy">${tax.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-slate-muted items-center">
                <span>Shipping</span>
                {shipping === 0 ? (
                  <span className="font-bold text-success bg-green-50 px-2 py-0.5 rounded text-xs">
                    FREE
                  </span>
                ) : (
                  <span className="font-semibold text-navy">${shipping.toFixed(2)}</span>
                )}
              </div>

              {shipping > 0 && (
                <div className="text-xs text-slate-muted bg-accent-light p-2.5 rounded-xl border border-accent/20">
                  Add <span className="font-bold text-navy">${(50 - subtotal).toFixed(2)}</span> more to qualify for <strong>FREE Shipping</strong>!
                </div>
              )}

              <div className="pt-4 border-t border-gray-100 flex justify-between items-baseline">
                <div>
                  <div className="text-base font-extrabold text-navy">Grand Total</div>
                  <div className="text-[11px] text-slate-muted">Includes taxes and shipping</div>
                </div>
                <div className="text-2xl font-black text-navy">
                  ${total.toFixed(2)}
                </div>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-accent hover:bg-accent-hover text-navy font-extrabold text-base py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 transform active:scale-98"
            >
              <span>Proceed to Checkout</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>

            {/* Assurance icons */}
            <div className="pt-2 text-center text-xs text-slate-muted space-y-1">
              <div className="flex items-center justify-center gap-1.5 text-gray-500">
                <svg className="w-4 h-4 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <span>SSL Encrypted Checkout</span>
              </div>
              <p className="text-[11px]">30-Day Money-Back Guarantee</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
