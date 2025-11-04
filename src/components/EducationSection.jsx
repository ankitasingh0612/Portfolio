import React from 'react';

const EducationSection = () => {
  const educationData = [
    {
      institution: "Institute of technology and management gida gorakhpur",
      degree: "Bachelor of Technology - BTech, Computer science and engineering",
      duration: "Sep 2022 - May 2026",
      grade: null
    },
    {
      institution: "BBP intercollege",
      degree: "Intermediate, PCM",
      duration: "Jun 2020 - Apr 2022",
      grade: "1st"
    },
    {
      institution: "Surya Academy",
      degree: "High school, Science",
      duration: "Apr 2018 - Apr 2020",
      grade: "1st"
    }
  ];

  return (
    <section id="education" className="py-5" style={{ backgroundColor: '#303030' }}>
      <div className="container">
        <div className="row">
          <div className="col-12">
            <h2 className="text-white display-5 display-4-lg fw-bold mb-5 text-center">EDUCATION</h2>
          </div>
        </div>
        <div className="row g-3 g-md-4 justify-content-center">
          {educationData.map((edu, index) => (
            <div key={index} className="col-12 col-md-6 col-lg-4 mb-3 mb-md-4">
              <div className="card h-100 border-0 shadow" style={{ backgroundColor: '#2D3748' }}>
                <div className="card-body p-3 p-md-4">
                  <div className="d-flex align-items-start mb-3">
                    <div className="rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0" style={{ backgroundColor: '#a3a3a3', width: '45px', height: '45px' }}>
                      <i className="fas fa-graduation-cap text-white"></i>
                    </div>
                    <div className="flex-grow-1">
                      <h5 className="text-white mb-2 fw-bold lh-sm" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}>{edu.institution}</h5>
                    </div>
                  </div>
                  <p className="text-light mb-2 lh-sm" style={{ fontSize: 'clamp(0.8rem, 1.8vw, 0.95rem)' }}>{edu.degree}</p>
                  <p className="text-white mb-3 lh-sm" style={{ fontSize: 'clamp(0.75rem, 1.6vw, 0.9rem)' }}>{edu.duration}</p>
                  {edu.grade && (
                    <span className="badge text-white px-3 py-2" style={{ backgroundColor: '#a3a3a3', fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)' }}>
                      Grade: {edu.grade}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;