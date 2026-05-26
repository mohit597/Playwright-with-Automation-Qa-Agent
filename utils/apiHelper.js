// utils/apiHelper.js
/**
 * Utility functions for API testing
 */

const axios = require('axios');
require('dotenv').config();

const API_BASE_URL = process.env.API_BASE_URL || 'https://demo.inventree.org/api/';
const API_TOKEN = process.env.API_TOKEN || '';

/**
 * Create API client with authentication
 */
const createApiClient = () => {
  return axios.create({
    baseURL: API_BASE_URL,
    headers: {
      'Authorization': `Token ${API_TOKEN}`,
      'Content-Type': 'application/json',
    },
  });
};

/**
 * Generic GET request
 */
const apiGet = async (endpoint, config = {}) => {
  try {
    const client = createApiClient();
    const response = await client.get(endpoint, config);
    return { success: true, status: response.status, data: response.data };
  } catch (error) {
    return {
      success: false,
      status: error.response?.status,
      error: error.response?.data || error.message,
    };
  }
};

/**
 * Generic POST request
 */
const apiPost = async (endpoint, data, config = {}) => {
  try {
    const client = createApiClient();
    const response = await client.post(endpoint, data, config);
    return { success: true, status: response.status, data: response.data };
  } catch (error) {
    return {
      success: false,
      status: error.response?.status,
      error: error.response?.data || error.message,
    };
  }
};

/**
 * Generic PUT request
 */
const apiPut = async (endpoint, data, config = {}) => {
  try {
    const client = createApiClient();
    const response = await client.put(endpoint, data, config);
    return { success: true, status: response.status, data: response.data };
  } catch (error) {
    return {
      success: false,
      status: error.response?.status,
      error: error.response?.data || error.message,
    };
  }
};

/**
 * Generic DELETE request
 */
const apiDelete = async (endpoint, config = {}) => {
  try {
    const client = createApiClient();
    const response = await client.delete(endpoint, config);
    return { success: true, status: response.status, data: response.data };
  } catch (error) {
    return {
      success: false,
      status: error.response?.status,
      error: error.response?.data || error.message,
    };
  }
};

/**
 * Generic PATCH request
 */
const apiPatch = async (endpoint, data, config = {}) => {
  try {
    const client = createApiClient();
    const response = await client.patch(endpoint, data, config);
    return { success: true, status: response.status, data: response.data };
  } catch (error) {
    return {
      success: false,
      status: error.response?.status,
      error: error.response?.data || error.message,
    };
  }
};

/**
 * Get users list
 */
const getUsers = async () => apiGet('/users/');

/**
 * Get user by ID
 */
const getUserById = async (userId) => apiGet(`/users/${userId}/`);

/**
 * Create new user
 */
const createUser = async (userData) => apiPost('/users/', userData);

/**
 * Update user
 */
const updateUser = async (userId, userData) => apiPut(`/users/${userId}/`, userData);

/**
 * Delete user
 */
const deleteUser = async (userId) => apiDelete(`/users/${userId}/`);

/**
 * Get parts list
 */
const getParts = async (params = {}) => apiGet('/parts/', { params });

/**
 * Get part by ID
 */
const getPartById = async (partId) => apiGet(`/parts/${partId}/`);

/**
 * Create new part
 */
const createPart = async (partData) => apiPost('/parts/', partData);

/**
 * Update part
 */
const updatePart = async (partId, partData) => apiPut(`/parts/${partId}/`, partData);

/**
 * Delete part
 */
const deletePart = async (partId) => apiDelete(`/parts/${partId}/`);

/**
 * Get stock list
 */
const getStock = async (params = {}) => apiGet('/stock/', { params });

/**
 * Get stock item by ID
 */
const getStockById = async (stockId) => apiGet(`/stock/${stockId}/`);

/**
 * Verify response status
 */
const expectStatus = (response, expectedStatus) => {
  if (response.status !== expectedStatus) {
    throw new Error(
      `Expected status ${expectedStatus}, got ${response.status}. Response: ${JSON.stringify(response.error)}`
    );
  }
};

/**
 * Verify response has property
 */
const expectProperty = (data, property) => {
  if (!data.hasOwnProperty(property)) {
    throw new Error(`Expected property '${property}' not found in response`);
  }
};

/**
 * Verify response data
 */
const expectData = (data, expectedData) => {
  Object.entries(expectedData).forEach(([key, value]) => {
    if (data[key] !== value) {
      throw new Error(`Property '${key}': expected ${value}, got ${data[key]}`);
    }
  });
};

module.exports = {
  createApiClient,
  apiGet,
  apiPost,
  apiPut,
  apiDelete,
  apiPatch,
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getParts,
  getPartById,
  createPart,
  updatePart,
  deletePart,
  getStock,
  getStockById,
  expectStatus,
  expectProperty,
  expectData,
};
