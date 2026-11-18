import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ConfirmationPage() {
  const { lastOrder } = useCart();

  // If no order exists in state/session (e.g. direct URL visit), show demo confirmation or prompt
  if (!lastOrder) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-white rounded-3xl p-10 sm:p-14 max-w-lg mx-auto border border-gray-100 shadow-sm space-y-5">
          <div className="w-16 h-16 bg-accent-light text-navy rounded-full flex items-center justify-center mx-auto">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-navy">No Active Order Found</h2>
          <p className="text-sm text-slate-muted">
            You don't have a recently placed order in this session. Head to our store to select your favorite electronics!
          </p>
          <Link
            to="/products"
            className="inline-block bg-accent hover:bg-accent-hover text-navy font-bold px-6 py-3 rounded-xl transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  // Delivery estimation (3 business days ahead)
  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + 3);
  const formattedDelivery = deliveryDate.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Success Hero Card */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-100 shadow-sm text-center space-y-6">
        <div className="w-20 h-20 bg-success-light text-success rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <div>
          <span className="inline-block bg-green-100 text-success text-xs font-black uppercase tracking-wider px-3.5 py-1 rounded-full mb-3">
            Payment & Order Confirmed
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-navy">
            Thank You For Your Order!
          </h1>
          <p className="text-sm sm:text-base text-slate-muted mt-2 max-w-md mx-auto">
            A confirmation email with your invoice and tracking link has been sent to{' '}
            <strong className="text-navy">{lastOrder.customer?.email}</strong>.
          </p>
        </div>

        {/* Order Reference Badge */}
        <div className="inline-flex flex-col sm:flex-row items-center gap-2 sm:gap-6 bg-page px-6 py-3.5 rounded-2xl border border-gray-200 text-xs sm:text-sm">
          <div>
            <span className="text-slate-muted">Order Reference: </span>
            <span className="font-mono font-bold text-navy">{lastOrder.orderId}</span>
          </div>
          <span className="hidden sm:inline text-gray-300">|</span>
          <div>
            <span className="text-slate-muted">Est. Delivery: </span>
            <span className="font-bold text-success">{formattedDelivery}</span>
          </div>
        </div>
      </div>

      {/* Order Details Breakdown Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-sm space-y-8">
        <h2 className="text-xl font-extrabold text-navy pb-4 border-b border-gray-100 flex items-center justify-between">
          <span>Order Summary</span>
          <span className="text-xs font-bold text-slate-muted uppercase tracking-wider">
            {lastOrder.items?.length} items
          </span>
        </h2>

        {/* Items List */}
        <div className="divide-y divide-gray-100">
          {lastOrder.items?.map((item, idx) => (
            <div key={idx} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl bg-gray-50 overflow-hidden flex-shrink-0 border border-gray-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=800&auto=format&fit=crop&q=80';
                    }}
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-navy line-clamp-1">{item.name}</h4>
                  <div className="text-xs text-slate-muted mt-0.5">
                    Qty: <span className="font-semibold text-navy">{item.quantity}</span> × ${item.price?.toFixed(2)}
                  </div>
                </div>
              </div>
              <div className="text-right font-extrabold text-navy text-sm sm:text-base">
                ${(item.subtotal || item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Subtotals */}
        <div className="pt-4 border-t border-gray-100 space-y-2 text-sm bg-page p-5 rounded-2xl">
          <div className="flex justify-between text-slate-muted">
            <span>Subtotal</span>
            <span className="font-semibold text-navy">
              ${lastOrder.pricing?.subtotal?.toFixed(2)}
            </span>
          </div>
          <div className="flex justify-between text-slate-muted">
            <span>Shipping</span>
            <span className="font-semibold text-success">
              {lastOrder.pricing?.shipping === 0 ? 'FREE' : `$${lastOrder.pricing?.shipping?.toFixed(2)}`}
            </span>
          </div>
          <div className="flex justify-between text-slate-muted">
            <span>Estimated Sales Tax (8%)</span>
            <span className="font-semibold text-navy">
              ${lastOrder.pricing?.tax?.toFixed(2)}
            </span>
          </div>
          <div className="pt-3 border-t border-gray-200 flex justify-between items-baseline">
            <span className="text-base font-extrabold text-navy">Total Paid</span>
            <span className="text-2xl font-black text-navy">
              ${lastOrder.pricing?.total?.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Shipping & Payment Meta Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-gray-100 text-xs sm:text-sm">
          <div className="bg-page p-5 rounded-2xl space-y-2">
            <span className="font-bold text-navy block text-xs uppercase tracking-wider">
              Delivery Address
            </span>
            <p className="font-bold text-navy text-sm">{lastOrder.customer?.name}</p>
            <p className="text-slate-muted">{lastOrder.customer?.address?.street}</p>
            <p className="text-slate-muted">
              {lastOrder.customer?.address?.city}, {lastOrder.customer?.address?.postalCode}
            </p>
            <p className="text-slate-muted">Phone: {lastOrder.customer?.phone}</p>
          </div>

          <div className="bg-page p-5 rounded-2xl space-y-2">
            <span className="font-bold text-navy block text-xs uppercase tracking-wider">
              Payment & Status
            </span>
            <p className="font-bold text-navy text-sm">
              Method: <span className="font-normal text-slate-muted">{lastOrder.paymentMethod}</span>
            </p>
            <p className="text-slate-muted">
              Order Status: <span className="font-bold text-success">Confirmed & Dispatched</span>
            </p>
            <p className="text-slate-muted">
              Placed On: {new Date(lastOrder.createdAt || Date.now()).toLocaleString()}
            </p>
          </div>
        </div>

        {/* Microservices Architecture Banner */}
        <div className="p-4 bg-navy-light/10 border border-navy/10 rounded-2xl text-xs text-navy flex items-start gap-3">
          <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
          <div>
            <strong>Microservices Prepared:</strong> This order was generated following the API Gateway contract (`/api/orders`). When your backend microservices are booted, `src/services/api.js` will send this payload straight to your Node.js Gateway.
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to="/products"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-navy font-extrabold text-sm px-8 py-3.5 rounded-xl transition-all shadow-md"
          >
            <span>Continue Shopping</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>

          <button
            onClick={() => window.print()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-page hover:bg-gray-200 text-navy font-bold text-sm px-6 py-3.5 rounded-xl border border-gray-200 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            <span>Print Receipt</span>
          </button>
        </div>
      </div>
    </div>
  );
}
