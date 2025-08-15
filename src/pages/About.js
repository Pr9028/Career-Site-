import React from 'react';

export default function About() {
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary">About Us</h1>
            <p className="lead text-muted">Learn more about our mission and values</p>
          </div>
          
          <div className="row g-5">
            <div className="col-lg-6">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h3 className="card-title text-primary mb-4">Our Mission</h3>
                  <p className="card-text">
                    We are dedicated to creating innovative web solutions that empower businesses 
                    and individuals to achieve their goals. Our team combines technical expertise 
                    with creative problem-solving to deliver exceptional user experiences.
                  </p>
                  <p className="card-text">
                    Founded with a passion for technology and design, we strive to build 
                    applications that are not only functional but also beautiful and intuitive.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h3 className="card-title text-success mb-4">Our Values</h3>
                  <ul className="list-unstyled">
                    <li className="mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <strong>Innovation:</strong> Constantly exploring new technologies and approaches
                    </li>
                    <li className="mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <strong>Quality:</strong> Delivering excellence in every project we undertake
                    </li>
                    <li className="mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <strong>Collaboration:</strong> Working together to achieve better results
                    </li>
                    <li className="mb-3">
                      <i className="bi bi-check-circle-fill text-success me-2"></i>
                      <strong>User-Centric:</strong> Putting our users' needs first in everything we do
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="row mt-5">
            <div className="col-12">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h3 className="card-title text-info mb-4">Our Team</h3>
                  <div className="row g-4">
                    <div className="col-md-4">
                      <div className="text-center">
                        <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                          <i className="bi bi-person-fill text-primary" style={{fontSize: '2rem'}}></i>
                        </div>
                        <h5>John Doe</h5>
                        <p className="text-muted">Lead Developer</p>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="text-center">
                        <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                          <i className="bi bi-person-fill text-success" style={{fontSize: '2rem'}}></i>
                        </div>
                        <h5>Jane Smith</h5>
                        <p className="text-muted">UI/UX Designer</p>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="text-center">
                        <div className="bg-light rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '80px', height: '80px'}}>
                          <i className="bi bi-person-fill text-info" style={{fontSize: '2rem'}}></i>
                        </div>
                        <h5>Mike Johnson</h5>
                        <p className="text-muted">Project Manager</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 