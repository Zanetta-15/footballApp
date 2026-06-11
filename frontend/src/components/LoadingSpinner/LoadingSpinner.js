import React from 'react';

const LoadingSpinner = ({ message = "Loading data...", size = "lg" }) => {
  const spinnerSize = size === "sm" ? "1rem" : size === "lg" ? "3rem" : "2rem";
  
  return (
    <div className="loading-spinner">
      <div className="spinner-border" role="status" style={{ width: spinnerSize, height: spinnerSize }}>
        <span className="visually-hidden">Loading...</span>
      </div>
      <p className="mt-3 text-muted fw-medium">{message}</p>
      <div className="loading-dots mt-2">
        <span className="dot"></span>
        <span className="dot"></span>
        <span className="dot"></span>
      </div>
    </div>
  );
};

export default LoadingSpinner;