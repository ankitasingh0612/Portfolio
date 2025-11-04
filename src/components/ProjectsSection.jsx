import React from 'react';

const ProjectsSection = () => {
  const projects = [
    {
      title: 'Calculator',
      description: 'A modern calculator application built with HTML,CSS and JavaScript. Features include basic arithmetic operations, responsive design, and clean user interface.',
      image: '/c.png',
      tech: ['HTML', 'CSS', 'JavaScript']
    },
    {
      title: 'Digital Watch',
      description: 'An interactive digital watch application displaying real-time clock with multiple time zones, stopwatch functionality, and customizable themes.',
      image: '/b.jpeg',
      tech: ['JavaScript', 'CSS', 'HTML']
    },
    {
      title: 'Responsive Gallery',
      description: 'A responsive image gallery with filtering capabilities, lightbox functionality, and smooth animations. Optimized for all device sizes.',
      image: '/d.jpeg',
      tech: ['HTML', 'CSS', 'JavaScript', ]
    }
  ];

  return (
    <section id="projects" className="py-5" style={{ backgroundColor: '#F7FAFC' }}>
      <div className="container">
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="display-5 display-4-lg fw-bold text-dark">MY PROJECTS</h2>
          </div>
        </div>
        <div className="row g-3 g-md-4 justify-content-center">
          {projects.map((project, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4 mb-3 mb-md-4">
              <div className="card h-100 shadow border-0">
                <img 
                  src={project.image} 
                  className="card-img-top" 
                  alt={project.title}
                  style={{ height: 'clamp(180px, 25vw, 220px)', objectFit: 'cover' }}
                />
                <div className="card-body d-flex flex-column p-3 p-md-4">
                  <h5 className="card-title fw-bold text-uppercase mb-3" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)' }}>{project.title}</h5>
                  <p className="card-text flex-grow-1 lh-sm mb-3" style={{ fontSize: 'clamp(0.85rem, 2vw, 0.95rem)' }}>{project.description}</p>
                  <div className="mb-3">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="badge me-2 mb-1" style={{ backgroundColor: '#2D3748', fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)' }}>
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button className="btn text-white mt-auto w-100" style={{ backgroundColor: '#2D3748', fontSize: 'clamp(0.8rem, 2vw, 0.9rem)' }}>
                    View Project
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;