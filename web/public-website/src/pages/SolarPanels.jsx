
import React from 'react';
import { Link } from 'react-router-dom';

function SolarPanels() {
  return (
    <>
      <section className="bg-light py-5">
        <div className="container py-4">
          <div className="row align-items-center g-4">

            <div className="col-lg-7">
              <span className="badge bg-success mb-3">
                CLEAN ENERGY SOLUTIONS
              </span>

              <h1 className="display-4 fw-bold">
                Solar Panels for a <span className="text-success">Brighter Future</span>
              </h1>

              <p className="lead text-secondary mt-3">
                Generate your own clean electricity, reduce energy costs
                and make your property more energy efficient.
              </p>

              <Link to="/check-eligibility" className="btn btn-success btn-lg mt-3">
                Check Your Eligibility
              </Link>
            </div>

            <div className="col-lg-5">
              <div className="bg-white rounded-4 shadow-sm p-5 text-center">
                <div style={{ fontSize: '100px' }}>☀️</div>
                <h3 className="fw-bold text-success">Go Solar</h3>
                <p className="text-secondary mb-0">
                  Harness the power of sunlight.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5">

        <div className="text-center mb-5">
          <h2 className="fw-bold">Benefits of Solar Panels</h2>
          <p className="text-secondary">
            Discover how solar energy can help your property.
          </p>
        </div>

        <div className="row g-4">

          {[
            {
              icon: '💰',
              title: 'Reduce Electricity Bills',
              description: 'Generate electricity and reduce your dependence on grid power.'
            },
            {
              icon: '🌱',
              title: 'Clean Energy',
              description: 'Use renewable solar energy and reduce your environmental impact.'
            },
            {
              icon: '🏡',
              title: 'Energy Independence',
              description: 'Generate electricity at your own property during daylight hours.'
            }
          ].map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card border-0 shadow-sm h-100 p-4 text-center">
                <div className="display-4 mb-3">{item.icon}</div>
                <h4 className="fw-bold">{item.title}</h4>
                <p className="text-secondary mb-0">{item.description}</p>
              </div>
            </div>
          ))}

        </div>
      </section>

      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold">How Do Solar Panels Work?</h2>

          <p className="text-secondary mt-3 mx-auto" style={{ maxWidth: '750px' }}>
            Solar panels capture sunlight and convert it into direct current
            electricity. An inverter converts this into usable electricity
            for your home or business.
          </p>

          <div className="row g-4 mt-3">

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">☀️</div>
                <h5 className="fw-bold mt-2">1. Sunlight</h5>
                <p className="text-secondary mb-0">
                  Solar panels capture sunlight.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">⚡</div>
                <h5 className="fw-bold mt-2">2. Conversion</h5>
                <p className="text-secondary mb-0">
                  Solar electricity is converted by an inverter.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">🏠</div>
                <h5 className="fw-bold mt-2">3. Usage</h5>
                <p className="text-secondary mb-0">
                  Use the electricity in your property.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2 className="fw-bold">Interested in Solar Panels?</h2>
        <p className="text-secondary mt-2">
          Contact us to discuss a solar energy solution for your property.
        </p>

        <Link to="/check-eligibility" className="btn btn-success btn-lg mt-3">
          Check Eligibility
        </Link>
      </section>
    </>
  );
}

export default SolarPanels;
