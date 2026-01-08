/**
 * Environment Configuration
 * Centralized configuration for API endpoints and app settings
 */

const config = {
  // API Configuration
  API_BASE_URL: process.env.REACT_APP_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  
  // Token Configuration
  TOKEN_EXPIRY_MINUTES: parseInt(process.env.REACT_APP_TOKEN_EXPIRY_MINUTES, 10) || 30,
  
  // Environment
  ENV: process.env.REACT_APP_ENV || 'development',
  IS_DEVELOPMENT: process.env.NODE_ENV === 'development',
  
  // Storage Keys
  STORAGE_KEYS: {
    AUTH_TOKEN: 'auth_token',
    TOKEN_EXPIRY: 'token_expiry',
    USER_DATA: 'user_data',
  },
};

export default config;

