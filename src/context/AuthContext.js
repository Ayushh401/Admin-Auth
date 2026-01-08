import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import authService from '../services/authService';

/**
 * Authentication Context
 * Provides authentication state and methods throughout the app
 */

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sessionTimeRemaining, setSessionTimeRemaining] = useState(0);
  
  // Ref for logout function to avoid dependency issues in useEffect
  const logoutRef = useRef(null);

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = () => {
      const authenticated = authService.isAuthenticated();
      if (authenticated) {
        const userData = authService.getCurrentUser();
        setUser(userData);
        setIsAuthenticated(true);
        setSessionTimeRemaining(authService.getRemainingSessionTime());
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  /**
   * Logout user
   */
  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
    setSessionTimeRemaining(0);
  }, []);

  // Keep ref updated with latest logout function
  useEffect(() => {
    logoutRef.current = logout;
  }, [logout]);

  // Update session time remaining every minute
  useEffect(() => {
    if (!isAuthenticated) return;

    const interval = setInterval(() => {
      const remaining = authService.getRemainingSessionTime();
      setSessionTimeRemaining(remaining);
      
      // Auto logout when session expires
      if (remaining <= 0 && logoutRef.current) {
        logoutRef.current();
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [isAuthenticated]);

  /**
   * Login user
   */
  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await authService.login(email, password);
      setUser(result.user);
      setIsAuthenticated(true);
      setSessionTimeRemaining(authService.getRemainingSessionTime());
      return { success: true };
    } catch (err) {
      const errorMessage = err.message || 'Login failed';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Clear error state
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    user,
    isAuthenticated,
    isLoading,
    error,
    sessionTimeRemaining,
    login,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;

