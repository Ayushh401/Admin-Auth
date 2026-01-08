import React from 'react';
import '../styles/Loader.css';

/**
 * Loader Component
 * Displays a loading spinner with optional message
 */

const Loader = ({ message = 'Loading...', size = 'medium', fullScreen = false }) => {
  const sizeClass = `loader-spinner--${size}`;
  
  const content = (
    <div className={`loader ${fullScreen ? 'loader--fullscreen' : ''}`}>
      <div className={`loader-spinner ${sizeClass}`}>
        <div className="loader-ring"></div>
        <div className="loader-ring"></div>
        <div className="loader-ring"></div>
        <div className="loader-dot"></div>
      </div>
      {message && <p className="loader-message">{message}</p>}
    </div>
  );

  return content;
};

export default Loader;

