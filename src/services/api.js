/**
 * API Service Layer
 * Handles all HTTP requests to the Fake Store API
 * Base URL: https://fakestoreapi.com
 */
import axios from 'axios';

// Create an Axios instance with default configuration
const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all products from the Fake Store API
 * @returns {Promise<Array>} Array of product objects
 */
export const getAllProducts = async () => {
  const response = await api.get('/products');
  const baseProducts = response.data;
  
  // Duplicate products to create a larger catalog (100 products total)
  let extendedProducts = [...baseProducts];
  for (let i = 1; i <= 4; i++) {
    const duplicates = baseProducts.map(p => ({
      ...p,
      id: p.id + (i * 1000), // Ensure unique IDs
      title: `${p.title} (Variant ${i})`,
      price: Number((p.price * (1 + (i * 0.15))).toFixed(2)) // Vary the price slightly
    }));
    extendedProducts = [...extendedProducts, ...duplicates];
  }
  
  return extendedProducts;
};

/**
 * Fetch a single product by its ID
 * @param {number|string} id - The product ID
 * @returns {Promise<Object>} Product object
 */
export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

/**
 * Fetch all available product categories
 * @returns {Promise<Array>} Array of category strings
 */
export const getCategories = async () => {
  const response = await api.get('/products/categories');
  return response.data;
};

/**
 * Fetch products by category
 * @param {string} category - The category name
 * @returns {Promise<Array>} Array of product objects
 */
export const getProductsByCategory = async (category) => {
  const response = await api.get(`/products/category/${category}`);
  return response.data;
};

export default api;
