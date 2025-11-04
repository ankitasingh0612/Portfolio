import React from 'react';

const Skills = () => {
  const skills = [
    { name: 'HTML', icon: 'fab fa-html5', color: '#E34F26' },
    { name: 'CSS', icon: 'fab fa-css3-alt', color: '#1572B6' },
    { name: 'JavaScript', icon: 'fab fa-js-square', color: '#F7DF1E' },
    { name: 'Bootstrap', icon: 'fab fa-bootstrap', color: '#7952B3' },
    { name: 'Vite', icon: 'fas fa-bolt', color: '#646CFF' },
    { name: 'React', icon: 'fab fa-react', color: '#61DAFB' }
  ];

  return (
    <section id="skills" className="py-5" style={{ backgroundColor: '#F7FAFC' }}>
      <div className="container">
        <div className="row">
          <div className="col-12 text-center mb-5">
            <h2 className="display-5 display-4-lg fw-bold text-dark">MY SKILLS</h2>
          </div>
        </div>
        <div className="row justify-content-center g-3 g-md-4">
          {skills.map((skill, index) => (
            <div key={index} className="col-6 col-sm-4 col-md-3 col-lg-2 mb-3 mb-md-4">
              <div className="text-center p-3 p-md-4 bg-white rounded shadow-sm h-100 d-flex flex-column justify-content-center transition-all">
                <i className={`${skill.icon} mb-2 mb-md-3`} style={{ color: skill.color, fontSize: 'clamp(2rem, 4vw, 3rem)' }}></i>
                <h6 className="fw-bold text-dark mb-0" style={{ fontSize: 'clamp(0.8rem, 2vw, 1rem)' }}>{skill.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;