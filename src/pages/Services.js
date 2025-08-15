import React from 'react';

export default function Services() {
  const services = [
    {
      id: 1,
      title: "Web Development",
      description: "Custom web applications built with modern technologies like React, Node.js, and more.",
      icon: "bi-code-slash",
      color: "primary"
    },
    {
      id: 2,
      title: "Mobile Development",
      description: "Cross-platform mobile applications for iOS and Android using React Native.",
      icon: "bi-phone",
      color: "success"
    },
    {
      id: 3,
      title: "UI/UX Design",
      description: "Beautiful and intuitive user interfaces designed with user experience in mind.",
      icon: "bi-palette",
      color: "info"
    },
    {
      id: 4,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and deployment solutions for your applications.",
      icon: "bi-cloud",
      color: "warning"
    },
    {
      id: 5,
      title: "Database Design",
      description: "Efficient database architecture and optimization for better performance.",
      icon: "bi-database",
      color: "danger"
    },
    {
      id: 6,
      title: "API Development",
      description: "RESTful APIs and microservices to power your applications and integrations.",
      icon: "bi-gear",
      color: "secondary"
    }
  ];

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary">Our Services</h1>
            <p className="lead text-muted">Comprehensive solutions for all your digital needs</p>
          </div>
          
          <div className="row g-4">
            {services.map((service) => (
              <div key={service.id} className="col-lg-6 col-md-6">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-body text-center p-4">
                    <div className={`bg-${service.color} bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3`} 
                         style={{width: '60px', height: '60px'}}>
                      <i className={`bi ${service.icon} text-${service.color}`} style={{fontSize: '1.5rem'}}></i>
                    </div>
                    <h4 className="card-title fw-bold">{service.title}</h4>
                    <p className="card-text text-muted">{service.description}</p>
                    <button className={`btn btn-outline-${service.color} btn-sm`}>
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="row mt-5">
            <div className="col-12">
              <div className="card bg-primary text-white">
                <div className="card-body text-center p-5">
                  <h3 className="card-title mb-3">Ready to Get Started?</h3>
                  <p className="card-text mb-4">
                    Let's discuss your project requirements and find the perfect solution for your needs.
                  </p>
                  <button className="btn btn-light btn-lg me-3">
                    Contact Us
                  </button>
                  <button className="btn btn-outline-light btn-lg">
                    Request Quote
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 