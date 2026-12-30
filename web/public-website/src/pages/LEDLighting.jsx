
import React from 'react';
import { Link } from 'react-router-dom';

function LEDLighting() {
  const benefits = [
    {
      icon: '💡',
      title: 'Lower Electricity Usage',
      description: 'LED lights use less electricity than many traditional lighting options.'
    },
    {
      icon: '💰',
      title: 'Save on Energy Costs',
      description: 'Reduce lighting-related electricity consumption with efficient LED solutions.'
    },
    {
      icon: '🌱',
      title: 'Energy-Efficient Lighting',
      description: 'Choose modern lighting solutions designed for better energy efficiency.'
    }
  ];

  return (
    <>
      <section className="bg-light py-5">
        <div className="container py-4">
          <div className="row align-items-center g-4">

            <div className="col-lg-7">
              <span className="badge bg-success mb-3">
                SMART LIGHTING SOLUTIONS
              </span>

              <h1 className="display-4 fw-bold">
                Brighten Your Space with
                <span className="text-success"> LED Lighting</span>
              </h1>

              <p className="lead text-secondary mt-3">
                Upgrade your home or business with energy-efficient LED
                lighting. Enjoy quality illumination while reducing
                electricity consumption.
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
                <div style={{ fontSize: '100px' }}>💡</div>
                <h3 className="fw-bold text-success">
                  Light Up Efficiently
                </h3>
                <p className="text-secondary mb-0">
                  Better lighting with less energy consumption.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Benefits of LED Lighting</h2>
          <p className="text-secondary">
            Make your lighting more efficient and economical.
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
          <h2 className="fw-bold">How Does LED Lighting Work?</h2>

          <p className="text-secondary mt-3 mx-auto" style={{ maxWidth: '750px' }}>
            LED stands for Light Emitting Diode. LEDs produce light when
            electrical current passes through a semiconductor, making
            them an efficient lighting option.
          </p>

          <div className="row g-4 mt-3">

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">⚡</div>
                <h5 className="fw-bold mt-2">1. Electricity</h5>
                <p className="text-secondary mb-0">
                  Electrical current powers the LED.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">💡</div>
                <h5 className="fw-bold mt-2">2. Light Production</h5>
                <p className="text-secondary mb-0">
                  The LED semiconductor produces light.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 p-4 h-100 shadow-sm">
                <div className="fs-1">🏠</div>
                <h5 className="fw-bold mt-2">3. Efficient Lighting</h5>
                <p className="text-secondary mb-0">
                  Illuminate your home or business efficiently.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2 className="fw-bold">
          Ready to Upgrade Your Lighting?
        </h2>

        <p className="text-secondary mt-2">
          Explore energy-efficient LED lighting options for your property.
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

export default LEDLighting;
