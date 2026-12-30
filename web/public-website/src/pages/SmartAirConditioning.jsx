import React from 'react';
import { Link } from 'react-router-dom';

function SmartAirConditioning() {
  const benefits = [
    {
      icon: '💰',
      title: 'Energy Savings',
      description: 'Improve energy efficiency and manage your cooling and heating costs.'
    },
    {
      icon: '🌡️',
      title: 'Smart Temperature Control',
      description: 'Maintain comfortable indoor temperatures with intelligent controls.'
    },
    {
      icon: '🌱',
      title: 'Better Energy Efficiency',
      description: 'Choose efficient air-conditioning solutions to reduce energy consumption.'
    }
  ];

  return (
    <>
      <section className="bg-light py-5">
        <div className="container py-4">
          <div className="row align-items-center g-4">

            <div className="col-lg-7">
              <span className="badge bg-success mb-3">
                SMART COMFORT SOLUTIONS
              </span>

              <h1 className="display-4 fw-bold">
                Smart Air-Conditioning for a
                <span className="text-success"> Comfortable Future</span>
              </h1>

              <p className="lead text-secondary mt-3">
                Enjoy comfortable indoor temperatures with energy-efficient
                air-conditioning solutions designed for homes and businesses.
              </p>

              <Link
                to="/check-eligibility"
                className="btn btn-success btn-lg mt-3"
              >
                Check Your Eligibility
              </Link>
            </div>

            <div className="col-lg-5">
              <div className="bg-white rounded-4 shadow-sm p-5 text-center">
                <div style={{ fontSize: '100px' }}>❄️</div>
                <h3 className="fw-bold text-success">
                  Smart Comfort
                </h3>
                <p className="text-secondary mb-0">
                  Efficient cooling and heating for your property.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">
            Benefits of Smart Air-Conditioning
          </h2>
          <p className="text-secondary">
            Make your indoor environment more comfortable and efficient.
          </p>
        </div>

        <div className="row g-4">
          {benefits.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card border-0 shadow-sm h-100 p-4 text-center">
                <div className="display-4 mb-3">{item.icon}</div>
                <h4 className="fw-bold">{item.title}</h4>
                <p className="text-secondary mb-0">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold">
            How Does Smart Air-Conditioning Work?
          </h2>

          <p className="text-secondary mt-3 mx-auto" style={{ maxWidth: '750px' }}>
            Smart air-conditioning systems use intelligent controls
            and temperature settings to help manage indoor comfort
            and energy consumption.
          </p>

          <div className="row g-4 mt-3">

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">📱</div>
                <h5 className="fw-bold mt-2">1. Set Controls</h5>
                <p className="text-secondary mb-0">
                  Choose your preferred temperature and settings.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">🌡️</div>
                <h5 className="fw-bold mt-2">2. Manage Temperature</h5>
                <p className="text-secondary mb-0">
                  Smart controls help maintain indoor comfort.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">🏠</div>
                <h5 className="fw-bold mt-2">3. Enjoy Comfort</h5>
                <p className="text-secondary mb-0">
                  Enjoy a comfortable indoor environment.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2 className="fw-bold">
          Upgrade Your Air-Conditioning System
        </h2>

        <p className="text-secondary mt-2">
          Explore energy-efficient comfort solutions for your property.
        </p>

        <Link
          to="/check-eligibility"
          className="btn btn-success btn-lg mt-3"
        >
          Check Eligibility
        </Link>
      </section>
    </>
  );
}

export default SmartAirConditioning;
