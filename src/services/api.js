import axios from 'axios';
import config from '../config/environment';

/**
 * Axios instance with interceptors for API calls
 * Handles authentication tokens, request/response logging, and error handling
 */

const api = axios.create({
  baseURL: config.API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * - Adds authentication token to requests
 * - Checks token expiry before making requests
 */
api.interceptors.request.use(
  (requestConfig) => {
    const token = localStorage.getItem(config.STORAGE_KEYS.AUTH_TOKEN);
    const tokenExpiry = localStorage.getItem(config.STORAGE_KEYS.TOKEN_EXPIRY);

    // Check if token has expired
    if (tokenExpiry && new Date().getTime() > parseInt(tokenExpiry, 10)) {
      // Token expired - clear storage
      localStorage.removeItem(config.STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(config.STORAGE_KEYS.TOKEN_EXPIRY);
      localStorage.removeItem(config.STORAGE_KEYS.USER_DATA);
      
      // Redirect to login
      window.location.href = '/login';
      return Promise.reject(new Error('Token expired'));
    }

    if (token) {
      requestConfig.headers.Authorization = `Bearer ${token}`;
    }

    if (config.IS_DEVELOPMENT) {
      console.log(`[API Request] ${requestConfig.method?.toUpperCase()} ${requestConfig.url}`);
    }

    return requestConfig;
  },
  (error) => {
    console.error('[API Request Error]', error);
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * - Handles successful responses
 * - Handles errors globally (401, 500, etc.)
 */
api.interceptors.response.use(
  (response) => {
    if (config.IS_DEVELOPMENT) {
      console.log(`[API Response] ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error) => {
    const { response } = error;

    if (response) {
      switch (response.status) {
        case 401:
          // Unauthorized - clear auth and redirect
          localStorage.removeItem(config.STORAGE_KEYS.AUTH_TOKEN);
          localStorage.removeItem(config.STORAGE_KEYS.TOKEN_EXPIRY);
          localStorage.removeItem(config.STORAGE_KEYS.USER_DATA);
          window.location.href = '/login';
          break;
        case 403:
          console.error('[API] Forbidden access');
          break;
        case 404:
          console.error('[API] Resource not found');
          break;
        case 500:
          console.error('[API] Server error');
          break;
        default:
          console.error(`[API] Error: ${response.status}`);
      }
    } else if (error.request) {
      console.error('[API] Network error - no response received');
    } else {
      console.error('[API] Request setup error:', error.message);
    }

    return Promise.reject(error);
  }
);

export default api;

