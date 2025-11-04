import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="py-5" style={{ backgroundColor: '#2c2c2c' }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-12 mb-4 mb-lg-0 order-2 order-lg-1">
            <img 
              src="/a.jpg"
              alt="Developer workspace" 
              className="img-fluid rounded w-100 shadow"
            />
          </div>
          <div className="col-lg-6 col-md-12 order-1 order-lg-2 px-3 px-md-4">
            <h2 className="text-white display-5 display-4-lg fw-bold mb-4">ABOUT ME</h2>
            <p className="text-light mb-4 fs-6 fs-5-md lh-base">
              Hi,I am a passionate frontend developer and a final-year B.Tech Computer Science student. I specialize in creating responsive, user-friendly web interfaces using technologies like HTML, CSS, JavaScript, and React.
            </p>
            <p className="text-light mb-4 fs-6 fs-5-md lh-base">
              I'm constantly learning and exploring new tools to improve my craft—from mastering responsive design to optimizing performance.I’m looking to collaborate on exciting projects, internships, or anything that pushes my skills and creativity to the next level.
            </p>
            <button className="btn text-white px-4 py-3 w-100 w-sm-auto" style={{ backgroundColor: 'black' }} onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
              View My Work
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;