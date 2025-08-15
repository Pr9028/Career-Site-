import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-lg-10 mx-auto">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold text-primary">Contact Us</h1>
            <p className="lead text-muted">Get in touch with us for any questions or inquiries</p>
          </div>
          
          <div className="row g-5">
            <div className="col-lg-8">
              <div className="card shadow-sm">
                <div className="card-body p-5">
                  <h3 className="card-title text-primary mb-4">Send us a Message</h3>
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="name" className="form-label">Full Name</label>
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label htmlFor="email" className="form-label">Email Address</label>
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-12">
                        <label htmlFor="subject" className="form-label">Subject</label>
                        <input
                          type="text"
                          className="form-control"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="col-12">
                        <label htmlFor="message" className="form-label">Message</label>
                        <textarea
                          className="form-control"
                          id="message"
                          name="message"
                          rows="5"
                          value={formData.message}
                          onChange={handleChange}
                          required
                        ></textarea>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn btn-primary btn-lg">
                          Send Message
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4">
              <div className="card shadow-sm">
                <div className="card-body p-4">
                  <h4 className="card-title text-primary mb-4">Contact Information</h4>
                  
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style={{width: '40px', height: '40px'}}>
                      <i className="bi bi-geo-alt text-primary"></i>
                    </div>
                    <div>
                      <h6 className="mb-0">Address</h6>
                      <p className="text-muted mb-0">123 Business Street<br />New York, NY 10001</p>
                    </div>
                  </div>
                  
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-success bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style={{width: '40px', height: '40px'}}>
                      <i className="bi bi-telephone text-success"></i>
                    </div>
                    <div>
                      <h6 className="mb-0">Phone</h6>
                      <p className="text-muted mb-0">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="d-flex align-items-center mb-3">
                    <div className="bg-info bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style={{width: '40px', height: '40px'}}>
                      <i className="bi bi-envelope text-info"></i>
                    </div>
                    <div>
                      <h6 className="mb-0">Email</h6>
                      <p className="text-muted mb-0">info@company.com</p>
                    </div>
                  </div>
                  
                  <div className="d-flex align-items-center">
                    <div className="bg-warning bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" 
                         style={{width: '40px', height: '40px'}}>
                      <i className="bi bi-clock text-warning"></i>
                    </div>
                    <div>
                      <h6 className="mb-0">Business Hours</h6>
                      <p className="text-muted mb-0">Mon - Fri: 9AM - 6PM<br />Sat: 10AM - 4PM</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="card shadow-sm mt-4">
                <div className="card-body p-4">
                  <h5 className="card-title text-primary mb-3">Follow Us</h5>
                  <div className="d-flex gap-3">
                    <button className="btn btn-outline-primary">
                      <i className="bi bi-facebook"></i>
                    </button>
                    <button className="btn btn-outline-info">
                      <i className="bi bi-twitter"></i>
                    </button>
                    <button className="btn btn-outline-danger">
                      <i className="bi bi-instagram"></i>
                    </button>
                    <button className="btn btn-outline-dark">
                      <i className="bi bi-linkedin"></i>
                    </button>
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