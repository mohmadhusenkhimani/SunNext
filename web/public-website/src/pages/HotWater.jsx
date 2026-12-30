
import React from 'react';
import { Link } from 'react-router-dom';

function HotWater() {
  const benefits = [
    {
      icon: '💰',
      title: 'Lower Energy Costs',
      description: 'Choose efficient hot water systems to help reduce household energy consumption.'
    },
    {
      icon: '🌱',
      title: 'Energy Efficiency',
      description: 'Explore modern systems designed to use energy more efficiently.'
    },
    {
      icon: '🚿',
      title: 'Everyday Comfort',
      description: 'Enjoy reliable hot water for your daily household or business needs.'
    }
  ];

  return (
    <>
      <section className="bg-light py-5">
        <div className="container py-4">
          <div className="row align-items-center g-4">

            <div className="col-lg-7">
              <span className="badge bg-success mb-3">
                ENERGY-EFFICIENT HOT WATER
              </span>

              <h1 className="display-4 fw-bold">
                Smarter Hot Water for a
                <span className="text-success"> Better Future</span>
              </h1>

              <p className="lead text-secondary mt-3">
                Discover energy-efficient hot water solutions for your home
                or business. Improve energy performance while enjoying
                everyday comfort.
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
                <div style={{ fontSize: '100px' }}>🚿</div>
                <h3 className="fw-bold text-success">
                  Efficient Hot Water
                </h3>
                <p className="text-secondary mb-0">
                  Smart solutions for everyday comfort.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">
            Benefits of Energy-Efficient Hot Water
          </h2>
          <p className="text-secondary">
            Make your hot water system more efficient.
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
            How Do Efficient Hot Water Systems Work?
          </h2>

          <p className="text-secondary mt-3 mx-auto" style={{ maxWidth: '750px' }}>
            Modern hot water systems use different technologies to heat
            and store water efficiently. Heat-pump systems, for example,
            transfer heat from the surrounding air to heat water.
          </p>

          <div className="row g-4 mt-3">

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">🌡️</div>
                <h5 className="fw-bold mt-2">1. Capture Heat</h5>
                <p className="text-secondary mb-0">
                  A heat-pump system extracts heat from surrounding air.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">⚡</div>
                <h5 className="fw-bold mt-2">2. Heat Water</h5>
                <p className="text-secondary mb-0">
                  The system transfers heat to the water in the tank.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">🚿</div>
                <h5 className="fw-bold mt-2">3. Use Hot Water</h5>
                <p className="text-secondary mb-0">
                  Enjoy hot water for your everyday needs.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2 className="fw-bold">
          Interested in Efficient Hot Water Solutions?
        </h2>

        <p className="text-secondary mt-2">
          Explore suitable hot water options for your property.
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

export default HotWater;
