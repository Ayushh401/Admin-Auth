import config from '../config/environment';

/**
 * Authentication Service
 * Handles login, logout, and token management
 * Uses mocked authentication (JSONPlaceholder doesn't have auth endpoints)
 */

// Valid demo credentials
const VALID_CREDENTIALS = {
  email: 'admin@example.com',
  password: 'password123',
};

// Generate a mock JWT-like token
const generateToken = () => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({ 
    sub: '1', 
    email: VALID_CREDENTIALS.email,
    iat: Date.now(),
    exp: Date.now() + config.TOKEN_EXPIRY_MINUTES * 60 * 1000
  }));
  const signature = btoa(Math.random().toString(36).substring(2));
  return `${header}.${payload}.${signature}`;
};

const authService = {
  /**
   * Login user with credentials
   * Uses mocked authentication for demo purposes
   * @param {string} email - User email
   * @param {string} password - User password
   * @returns {Promise<{token: string, user: object}>}
   */
  async login(email, password) {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 800));

    // Validate credentials
    if (email === VALID_CREDENTIALS.email && password === VALID_CREDENTIALS.password) {
      const token = generateToken();

      // Calculate token expiry time
      const expiryTime = new Date().getTime() + config.TOKEN_EXPIRY_MINUTES * 60 * 1000;

      // Store token and expiry in localStorage
      localStorage.setItem(config.STORAGE_KEYS.AUTH_TOKEN, token);
      localStorage.setItem(config.STORAGE_KEYS.TOKEN_EXPIRY, expiryTime.toString());

      // Store user data
      const userData = {
        id: 1,
        email,
        name: 'Admin User',
        loginTime: new Date().toISOString(),
      };
      localStorage.setItem(config.STORAGE_KEYS.USER_DATA, JSON.stringify(userData));

      return {
        token,
        user: userData,
      };
    } else {
      throw new Error('Invalid email or password. Use demo credentials.');
    }
  },

  /**
   * Logout user
   * Clears all authentication data from localStorage
   */
  logout() {
    localStorage.removeItem(config.STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem(config.STORAGE_KEYS.TOKEN_EXPIRY);
    localStorage.removeItem(config.STORAGE_KEYS.USER_DATA);
  },

  /**
   * Check if user is authenticated
   * Validates token existence and expiry
   * @returns {boolean}
   */
  isAuthenticated() {
    const token = localStorage.getItem(config.STORAGE_KEYS.AUTH_TOKEN);
    const tokenExpiry = localStorage.getItem(config.STORAGE_KEYS.TOKEN_EXPIRY);

    if (!token) return false;

    // Check token expiry
    if (tokenExpiry && new Date().getTime() > parseInt(tokenExpiry, 10)) {
      // Token expired - clear storage
      this.logout();
      return false;
    }

    return true;
  },

  /**
   * Get current user data
   * @returns {object|null}
   */
  getCurrentUser() {
    const userData = localStorage.getItem(config.STORAGE_KEYS.USER_DATA);
    return userData ? JSON.parse(userData) : null;
  },

  /**
   * Get authentication token
   * @returns {string|null}
   */
  getToken() {
    return localStorage.getItem(config.STORAGE_KEYS.AUTH_TOKEN);
  },

  /**
   * Get token expiry time
   * @returns {Date|null}
   */
  getTokenExpiry() {
    const expiry = localStorage.getItem(config.STORAGE_KEYS.TOKEN_EXPIRY);
    return expiry ? new Date(parseInt(expiry, 10)) : null;
  },

  /**
   * Get remaining session time in minutes
   * @returns {number}
   */
  getRemainingSessionTime() {
    const expiry = localStorage.getItem(config.STORAGE_KEYS.TOKEN_EXPIRY);
    if (!expiry) return 0;
    
    const remaining = parseInt(expiry, 10) - new Date().getTime();
    return Math.max(0, Math.floor(remaining / 60000));
  },

  /**
   * Get demo credentials for display
   * @returns {object}
   */
  getDemoCredentials() {
    return VALID_CREDENTIALS;
  },
};

export default authService;
