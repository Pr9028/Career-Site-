import React from 'react';

export default function Home() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-lg-8 mx-auto">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary">Welcome to Our Fullstack App</h1>
            <p className="lead text-muted">A modern React application with proper routing and navigation</p>
          </div>
          
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-primary">
                    <i className="bi bi-lightning-charge me-2"></i>
                    Fast & Responsive
                  </h5>
                  <p className="card-text">
                    Built with React and Bootstrap for optimal performance and mobile-first design.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-success">
                    <i className="bi bi-gear me-2"></i>
                    Modern Architecture
                  </h5>
                  <p className="card-text">
                    Clean component structure with proper routing and state management.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-info">
                    <i className="bi bi-shield-check me-2"></i>
                    Secure & Reliable
                  </h5>
                  <p className="card-text">
                    Built with security best practices and comprehensive error handling.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h5 className="card-title text-warning">
                    <i className="bi bi-people me-2"></i>
                    User-Friendly
                  </h5>
                  <p className="card-text">
                    Intuitive navigation and user experience designed for all users.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-5">
            <button className="btn btn-primary btn-lg me-3">
              Get Started
            </button>
            <button className="btn btn-outline-secondary btn-lg">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

