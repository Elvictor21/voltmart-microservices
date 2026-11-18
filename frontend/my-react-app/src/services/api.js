
import axios from "axios";

// Your API Gateway runs on port 3000.
const API_BASE =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Fetch all products through the API Gateway.
export const fetchProducts = async () => {
  const response = await api.get("/products");
  return response.data;
};

// Fetch featured products.
export const fetchFeaturedProducts = async () => {
  const response = await api.get("/products/featured");
  return response.data;
};

// Fetch a single product.
export const fetchProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Submit customer details through the Gateway.
// Requires POST /api/customers to be implemented.
export const submitCustomerInfo = async (customerInfo) => {
  const response = await api.post("/customers", customerInfo);
  return response.data;
};

// Create an order through the Gateway.
// Requires POST /api/orders to be implemented.
export const createOrder = async (orderData) => {
  const response = await api.post("/orders", orderData);
  return response.data;
};

export default api;
