import React, { useEffect } from 'react';
import './Toast.css';

export default function Toast({ message, isVisible, onClose }) {
  useEffect(() => {
    if (isVisible && message) {
      const timer = setTimeout(() => {
        onClose();
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, message, onClose]);

  return (
    <div className={`toast-container ${isVisible ? 'show' : ''}`} role="alert">
      <div className="toast-content">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="16" 
          height="16" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        <span className="toast-message">{message}</span>
      </div>
    </div>
  );
}
