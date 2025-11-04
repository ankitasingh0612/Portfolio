import React from 'react';

const NotFound = () => {
  return (
    <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', backgroundColor: '#F8F9FA' }}>
      <div className="text-center">
        <h1 className="display-1 fw-bold text-dark mb-4">404</h1>
        <p className="fs-4 text-muted mb-4">Page not found</p>
        <a 
          href="/" 
          className="btn btn-primary btn-lg px-4"
          style={{ backgroundColor: '#8B5CF6', borderColor: '#8B5CF6' }}
        >
          Go back home
        </a>
      </div>
    </div>
  );
};

export default NotFound;