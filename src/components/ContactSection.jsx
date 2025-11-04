import React from 'react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-5" style={{ backgroundColor: '#2D3748' }}>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
            <h2 className="text-white display-5 display-4-lg fw-bold mb-4">CONTACT ME</h2>
            <div className="mb-4">
              <p className="text-light mb-3 d-flex align-items-center" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>
                <i className="fas fa-envelope me-3 flex-shrink-0"></i>
                <span>singhankit919869@gmail.com</span>
              </p>
              <p className="text-light mb-3 d-flex align-items-center" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>
                <i className="fas fa-phone me-3 flex-shrink-0"></i>
                <span>9005614426</span>
              </p>
              <p className="text-light mb-3 d-flex align-items-center" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>
                <i className="fab fa-linkedin me-3 flex-shrink-0"></i>
                <a href="https://www.linkedin.com/in/ankita-singh-73a600252?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="text-light text-decoration-none">
                  LinkedIn Profile
                </a>
              </p>
            </div>
            <div className="social-links d-flex flex-wrap gap-3">
              <a href="#" className="text-decoration-none">
                <i className="fab fa-facebook" style={{ color: '#a3a3a3', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}></i>
              </a>
              <a href="#" className="text-decoration-none">
                <i className="fab fa-instagram" style={{ color: '#a3a3a3', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}></i>
              </a>
              <a href="#" className="text-decoration-none">
                <i className="fab fa-youtube" style={{ color: '#a3a3a3', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}></i>
              </a>
              <a href="https://www.linkedin.com/in/anjali-singh-2742b6297/" target="_blank" rel="noopener noreferrer" className="text-decoration-none">
                <i className="fab fa-linkedin" style={{ color: '#a3a3a3', fontSize: 'clamp(1.5rem, 3vw, 2rem)' }}></i>
              </a>
            </div>
          </div>
          <div className="col-lg-6 col-md-12">
            <div className="bg-white p-3 p-md-4 rounded shadow">
              <form>
                <div className="row mb-3">
                  <div className="col-12 col-sm-6 mb-3 mb-sm-0">
                    <label className="form-label fw-medium">First Name</label>
                    <input type="text" className="form-control form-control-lg" />
                  </div>
                  <div className="col-12 col-sm-6">
                    <label className="form-label fw-medium">Last Name</label>
                    <input type="text" className="form-control form-control-lg" />
                  </div>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-medium">Email Address</label>
                  <input type="email" className="form-control form-control-lg" />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-medium">Message</label>
                  <textarea className="form-control form-control-lg" rows="4" style={{ resize: 'vertical' }}></textarea>
                </div>
                <button type="submit" className="btn text-white px-4 py-3 w-100" style={{ backgroundColor: '#1A202C', fontSize: 'clamp(0.9rem, 2vw, 1rem)' }}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;