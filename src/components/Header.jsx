import React, { useState } from 'react';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-md navbar-dark fixed-top shadow" style={{ backgroundColor: '#1b1a1cff', zIndex: 1050 }}>
      <div className="container">
        {/* Logo */}
        <a href="#home" className="navbar-brand fw-bold fs-4">
          ANKITA SINGH
        </a>

        {/* Mobile menu button */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation */}
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <div className="navbar-nav ms-auto">
            <a href="#home" className="nav-link text-white px-2 px-md-3">
              Home
            </a>
            <a href="#about" className="nav-link text-white px-2 px-md-3">
              About
            </a>
            <a href="#skills" className="nav-link text-white px-2 px-md-3">
              Skills
            </a>
            <a href="#education" className="nav-link text-white px-2 px-md-3">
              Education
            </a>
            <a href="#projects" className="nav-link text-white px-2 px-md-3">
              Projects
            </a>
            <a href="#contact" className="nav-link text-white px-2 px-md-3">
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;