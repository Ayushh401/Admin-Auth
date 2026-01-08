import React from 'react';
import '../styles/ErrorMessage.css';

/**
 * Error Message Component
 * Displays error messages with retry option
 */

const ErrorMessage = ({ message, onRetry, onDismiss }) => {
  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h3 className="error-title">Something went wrong</h3>
        <p className="error-message">{message}</p>
        <div className="error-actions">
          {onRetry && (
            <button className="error-button error-button--primary" onClick={onRetry}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M23 4v6h-6" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              Try Again
            </button>
          )}
          {onDismiss && (
            <button className="error-button error-button--secondary" onClick={onDismiss}>
              Dismiss
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;

