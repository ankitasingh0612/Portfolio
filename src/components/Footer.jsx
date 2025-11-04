import React from 'react';

const Footer = () => {
  return (
    <footer className="py-4 text-center" style={{ backgroundColor: '#111313ff' }}>
      <div className="container">
        <div className="row">
          <div className="col-12 mb-3">
            <div className="d-flex flex-wrap justify-content-center gap-3 gap-md-4">
              <a href="#home" className="text-white text-decoration-none">Home</a>
              <a href="#about" className="text-white text-decoration-none">About</a>
              <a href="#skills" className="text-white text-decoration-none">Skills</a>
              <a href="#education" className="text-white text-decoration-none">Education</a>
              <a href="#projects" className="text-white text-decoration-none">Projects</a>
              <a href="#contact" className="text-white text-decoration-none">Contact</a>
            </div>
          </div>
          <div className="col-12">
            <p className="text-white mb-0" style={{ fontSize: 'clamp(0.8rem, 2vw, 1rem)' }}>Copyright © Ankita Singh</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;