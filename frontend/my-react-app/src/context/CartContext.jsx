
import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

// Create the context
const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('voltmart_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Error reading cart from localStorage:', error);
      return [];
    }
  });

  const [lastOrder, setLastOrder] = useState(() => {
    try {
      const savedOrder = sessionStorage.getItem('voltmart_last_order');
      return savedOrder ? JSON.parse(savedOrder) : null;
    } catch (error) {
      console.error('Error reading last order:', error);
      return null;
    }
  });

  const [notification, setNotification] = useState({
    visible: false,
    message: '',
    type: 'success',
  });

  // Persist cart locally
  useEffect(() => {
    try {
      localStorage.setItem('voltmart_cart', JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cart]);

  // Persist the last order for the current session
  useEffect(() => {
    try {
      if (lastOrder) {
        sessionStorage.setItem(
          'voltmart_last_order',
          JSON.stringify(lastOrder)
        );
      }
    } catch (error) {
      console.error('Error saving last order:', error);
    }
  }, [lastOrder]);

  // Display notifications
  const showNotification = (message, type = 'success') => {
    setNotification({ visible: true, message, type });

    setTimeout(() => {
      setNotification((prev) => ({
        ...prev,
        visible: false,
      }));
    }, 3000);
  };

  const hideNotification = () => {
    setNotification((prev) => ({
      ...prev,
      visible: false,
    }));
  };

  // Retrieve the cart from the Cart Service through the API Gateway
  const fetchCart = async (userId) => {
    const response = await api.get(`/cart/${userId}`);
    const cartData = response.data;

    const formattedCart = (cartData.items || []).map((item) => ({
      product: {
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        category: item.category,
      },
      quantity: item.quantity,
    }));

    setCart(formattedCart);
  };

  // Add a product to the cart
  const addToCart = async (product, quantityToAdd = 1) => {
    try {
      const qty = Math.max(1, parseInt(quantityToAdd, 10) || 1);
      const userId = 'demo-user-1';

      await api.post(`/cart/${userId}/items`, {
        productId: product.id,
        quantity: qty,
      });

      await fetchCart(userId);

      showNotification(`Added ${product.name} to cart!`);
    } catch (error) {
      console.error('Add to cart error:', error);

      showNotification(
        error.response?.data?.message ||
        'Unable to connect to the API Gateway',
        'error'
      );
    }
  };

  // Remove a product from the cart
  const removeFromCart = async (productId) => {
    try {
      const userId = 'demo-user-1';

      await api.delete(
        `/cart/${userId}/items/${productId}`
      );

      await fetchCart(userId);

      showNotification('Item removed from cart!');
    } catch (error) {
      console.error('Remove from cart error:', error);

      showNotification(
        error.response?.data?.message ||
        'Unable to connect to the API Gateway',
        'error'
      );
    }
  };

  // Update product quantity
  const updateQuantity = async (productId, newQuantity) => {
    const qty = parseInt(newQuantity, 10);

    if (qty <= 0 || isNaN(qty)) {
      await removeFromCart(productId);
      return;
    }

    try {
      const userId = 'demo-user-1';

      await api.patch(
        `/cart/${userId}/items/${productId}`,
        { quantity: qty }
      );

      await fetchCart(userId);

      showNotification('Item quantity updated!');
    } catch (error) {
      console.error('Update quantity error:', error);

      showNotification(
        error.response?.data?.message ||
        'Unable to connect to the API Gateway',
        'error'
      );
    }
  };

  // Clear the entire cart
  const clearCart = async () => {
    try {
      const userId = 'demo-user-1';

      await api.delete(`/cart/${userId}/items`);

      setCart([]);
      localStorage.removeItem('voltmart_cart');

      showNotification('Cart cleared successfully!');
    } catch (error) {
      console.error('Clear cart error:', error);

      showNotification(
        error.response?.data?.message ||
        'Unable to connect to the API Gateway',
        'error'
      );
    }
  };

  // Calculate cart totals
  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        shipping,
        tax,
        total,
        lastOrder,
        setLastOrder,
        notification,
        showNotification,
        hideNotification,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  return context;
}
