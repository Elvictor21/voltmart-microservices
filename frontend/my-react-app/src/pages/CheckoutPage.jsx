import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { submitCustomerInfo, createOrder } from '../services/api';

export default function CheckoutPage() {
  const { cart, subtotal, shipping, tax, total, clearCart, setLastOrder } = useCart();
  const navigate = useNavigate();

  // Form input state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'credit-card',
    cardNumber: '4111 2222 3333 4444', // Demo filler
    cardExp: '12/28',
    cardCvc: '123',
  });

  // Validation errors
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  // If user arrives with an empty cart
  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <div className="bg-white rounded-3xl p-12 max-w-lg mx-auto border border-gray-100 shadow-sm space-y-4">
          <h2 className="text-2xl font-bold text-navy">No items to checkout</h2>
          <p className="text-sm text-slate-muted">
            Your shopping cart is currently empty. Please add some electronic devices to continue.
          </p>
          <Link
            to="/products"
            className="inline-block bg-accent hover:bg-accent-hover text-navy font-bold px-6 py-3 rounded-xl transition-colors"
          >
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  // Handle inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Basic Form Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full Name is required';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Please enter at least 3 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (formData.phone.replace(/[^0-9]/g, '').length < 7) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'Delivery street address is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.postalCode.trim()) {
      newErrors.postalCode = 'Postal / Zip code is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit checkout order
  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Submit customer details to Customer Service via API Gateway
      const customerPayload = {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        address: {
          street: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
        },
      };

      const customerResult = await submitCustomerInfo(customerPayload);

      // 2. Submit order payload to Order Service via API Gateway
      const orderPayload = {
        customerId: customerResult.customerId,
        customer: customerPayload,
        items: cart.map((item) => ({
          productId: item.product.id,
          name: item.product.name,
          category: item.product.category,
          price: item.product.price,
          quantity: item.quantity,
          subtotal: item.product.price * item.quantity,
          image: item.product.image,
        })),
        pricing: {
          subtotal,
          shipping,
          tax,
          total,
        },
        paymentMethod:
          formData.paymentMethod === 'credit-card'
            ? 'Credit / Debit Card (Demo)'
            : 'Cash on Delivery',
      };

      const orderConfirmation = await createOrder(orderPayload);

      // 3. Save order confirmation to context/session
      setLastOrder(orderConfirmation);

      // 4. Clear the shopping cart
      clearCart();

      // 5. Navigate to confirmation page
      navigate('/confirmation');
    } catch (err) {
      console.error('Checkout error:', err);
      setApiError('Failed to process your order. Please check your details and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Checkout Progress Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-center gap-3 sm:gap-8 text-xs sm:text-sm font-bold">
        <Link to="/cart" className="flex items-center gap-2 text-success">
          <span className="w-6 h-6 rounded-full bg-success text-white flex items-center justify-center text-xs">
            ✓
          </span>
          <span>1. Cart</span>
        </Link>
        <span className="text-gray-300">&rarr;</span>
        <div className="flex items-center gap-2 text-navy">
          <span className="w-6 h-6 rounded-full bg-accent text-navy flex items-center justify-center text-xs font-black">
            2
          </span>
          <span className="underline decoration-accent underline-offset-4">2. Checkout & Details</span>
        </div>
        <span className="text-gray-300">&rarr;</span>
        <div className="flex items-center gap-2 text-gray-400">
          <span className="w-6 h-6 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs">
            3
          </span>
          <span>3. Confirmation</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Checkout Form (Spans 2 columns) */}
        <div className="lg:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-sm space-y-8"
          >
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-navy">
                Customer & Delivery Information
              </h1>
              <p className="text-sm text-slate-muted mt-1">
                Enter your details to receive order status and tracking updates
              </p>
            </div>

            {apiError && (
              <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium">
                {apiError}
              </div>
            )}

            {/* Contact Details Section */}
            <div className="space-y-4">
              <h2 className="text-sm font-bold text-navy uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                Contact Details
              </h2>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5" htmlFor="fullName">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  placeholder="e.g. Alexander Mitchell"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`w-full bg-page border rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-1 ${
                    errors.fullName
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-400'
                      : 'border-gray-200 focus:border-accent focus:ring-accent'
                  }`}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-500 mt-1 font-medium">{errors.fullName}</p>
                )}
              </div>

              {/* Email & Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5" htmlFor="email">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="alex@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={`w-full bg-page border rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-1 ${
                      errors.email
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-400'
                        : 'border-gray-200 focus:border-accent focus:ring-accent'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1 font-medium">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5" htmlFor="phone">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 234-5678"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full bg-page border rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-1 ${
                      errors.phone
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-400'
                        : 'border-gray-200 focus:border-accent focus:ring-accent'
                      }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500 mt-1 font-medium">{errors.phone}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Delivery Address Section */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <h2 className="text-sm font-bold text-navy uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                Delivery Address
              </h2>

              {/* Street Address */}
              <div>
                <label className="block text-xs font-bold text-navy mb-1.5" htmlFor="address">
                  Street Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="address"
                  name="address"
                  type="text"
                  placeholder="123 Tech Innovation Blvd, Apt 4B"
                  value={formData.address}
                  onChange={handleChange}
                  className={`w-full bg-page border rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-1 ${
                    errors.address
                      ? 'border-red-400 focus:border-red-500 focus:ring-red-400'
                      : 'border-gray-200 focus:border-accent focus:ring-accent'
                  }`}
                />
                {errors.address && (
                  <p className="text-xs text-red-500 mt-1 font-medium">{errors.address}</p>
                )}
              </div>

              {/* City & Postal Code Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5" htmlFor="city">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="San Francisco"
                    value={formData.city}
                    onChange={handleChange}
                    className={`w-full bg-page border rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-1 ${
                      errors.city
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-400'
                        : 'border-gray-200 focus:border-accent focus:ring-accent'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-xs text-red-500 mt-1 font-medium">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-navy mb-1.5" htmlFor="postalCode">
                    Postal / Zip Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="postalCode"
                    name="postalCode"
                    type="text"
                    placeholder="94105"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className={`w-full bg-page border rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-1 ${
                      errors.postalCode
                        ? 'border-red-400 focus:border-red-500 focus:ring-red-400'
                        : 'border-gray-200 focus:border-accent focus:ring-accent'
                    }`}
                  />
                  {errors.postalCode && (
                    <p className="text-xs text-red-500 mt-1 font-medium">{errors.postalCode}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <h2 className="text-sm font-bold text-navy uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                Payment Method (Demo)
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label
                  className={`border rounded-2xl p-4 flex items-center gap-3 cursor-pointer transition-all ${
                    formData.paymentMethod === 'credit-card'
                      ? 'border-accent bg-accent/5 ring-1 ring-accent'
                      : 'border-gray-200 hover:bg-page'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="credit-card"
                    checked={formData.paymentMethod === 'credit-card'}
                    onChange={handleChange}
                    className="text-accent focus:ring-accent"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-navy block text-sm">Credit / Debit Card</span>
                    <span className="text-slate-muted">Instant mock approval</span>
                  </div>
                </label>

                <label
                  className={`border rounded-2xl p-4 flex items-center gap-3 cursor-pointer transition-all ${
                    formData.paymentMethod === 'cod'
                      ? 'border-accent bg-accent/5 ring-1 ring-accent'
                      : 'border-gray-200 hover:bg-page'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleChange}
                    className="text-accent focus:ring-accent"
                  />
                  <div className="text-xs">
                    <span className="font-bold text-navy block text-sm">Cash on Delivery</span>
                    <span className="text-slate-muted">Pay when package arrives</span>
                  </div>
                </label>
              </div>

              {formData.paymentMethod === 'credit-card' && (
                <div className="p-4 bg-page rounded-2xl border border-gray-100 space-y-3">
                  <div className="text-xs text-slate-muted font-medium">
                    Demo Card Information (pre-filled for instant testing):
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-3 sm:col-span-2">
                      <input
                        type="text"
                        disabled
                        value={formData.cardNumber}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-mono text-navy"
                      />
                    </div>
                    <div className="col-span-3 sm:col-span-1 flex gap-2">
                      <input
                        type="text"
                        disabled
                        value={formData.cardExp}
                        className="w-1/2 bg-white border border-gray-200 rounded-xl px-2 py-2 text-xs font-mono text-center text-navy"
                      />
                      <input
                        type="text"
                        disabled
                        value={formData.cardCvc}
                        className="w-1/2 bg-white border border-gray-200 rounded-xl px-2 py-2 text-xs font-mono text-center text-navy"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Architecture note inside checkout */}
            <div className="p-4 bg-navy-light/10 border border-navy/10 rounded-2xl text-xs text-navy flex items-start gap-3">
              <svg className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <strong>Future Microservices Flow:</strong> Submitting will invoke `submitCustomerInfo()` (targeting Customer Microservice via API Gateway) and `createOrder()` (targeting Order Microservice via API Gateway).
              </div>
            </div>

            {/* Submit Action */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-accent hover:bg-accent-hover disabled:bg-gray-300 text-navy font-extrabold text-base py-4 px-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin w-5 h-5 text-navy" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  <span>Processing Order via API Gateway...</span>
                </>
              ) : (
                <>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Place Order • ${total.toFixed(2)}</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Order Review Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-100 shadow-sm space-y-6 sticky top-24">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <h2 className="text-xl font-extrabold text-navy">Order Summary</h2>
              <Link to="/cart" className="text-xs font-bold text-accent hover:underline">
                Edit Cart
              </Link>
            </div>

            {/* Quick Items Preview */}
            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 truncate">
                    <span className="font-bold text-navy bg-page px-1.5 py-0.5 rounded border border-gray-200">
                      {item.quantity}x
                    </span>
                    <span className="text-navy font-medium truncate" title={item.product.name}>
                      {item.product.name}
                    </span>
                  </div>
                  <span className="font-bold text-navy flex-shrink-0">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-2 text-sm">
              <div className="flex justify-between text-slate-muted">
                <span>Subtotal</span>
                <span className="font-semibold text-navy">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-muted">
                <span>Shipping</span>
                <span className="font-semibold text-success">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-slate-muted">
                <span>Estimated Tax</span>
                <span className="font-semibold text-navy">${tax.toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-gray-100 flex justify-between items-baseline">
                <span className="font-extrabold text-navy text-base">Grand Total</span>
                <span className="font-black text-2xl text-navy">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="p-3 bg-page rounded-xl text-[11px] text-slate-muted flex items-center gap-2">
              <svg className="w-4 h-4 text-success flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <span>Encrypted & secure checkout transaction</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
