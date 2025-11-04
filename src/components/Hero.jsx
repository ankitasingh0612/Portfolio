import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="d-flex align-items-center" style={{ 
      minHeight: '100vh',
     background: '#595959',
      paddingTop: '80px',
    }}>
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6 col-md-12 mb-4 mb-lg-0 order-2 order-lg-1">
            <h2 className="text-white mb-3 h4 h3-md h2-lg">Hi,I'm <b>Ankita Singh</b> </h2>
            <h1 className="display-4 display-3-lg fw-bold text-white mb-4">
              FRONT END<br />
              WEB DEVELOPER
            </h1>
            <button className="btn btn-outline-light btn-lg px-4 py-3 w-100 w-sm-auto" onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}>
              View My Work
            </button>
          </div>
          <div className="col-lg-6 col-md-12 text-center order-1 order-lg-2 mb-4 mb-lg-0">
            <div className="rounded-circle bg-dark d-inline-block mx-auto" style={{ width: 'min(280px, 70vw)', height: 'min(280px, 70vw)', maxWidth: '350px', maxHeight: '350px' }}>
              <img 
                src="/a.jpg"
                alt="Ankita Singh" 
                className="rounded-circle img-fluid w-100 h-100"
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;