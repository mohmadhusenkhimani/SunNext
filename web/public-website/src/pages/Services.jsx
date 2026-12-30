import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: '☀️',
    title: 'Solar Panels',
    description: 'Generate clean electricity from sunlight and reduce your electricity bills.',
    link: '/solar-panels'
  },
  {
    icon: '🔋',
    title: 'Solar Batteries',
    description: 'Store excess solar energy and use it when you need electricity.',
    link: '/solar-batteries'
  },
  {
    icon: '❄️',
    title: 'Smart Air-Conditioning',
    description: 'Improve energy efficiency and enjoy comfortable indoor temperatures.',
    link: '/smart-air-conditioning'
  },
  {
    icon: '🚿',
    title: 'Hot Water',
    description: 'Explore energy-efficient hot water systems for your home or business.',
    link: '/hot-water'
  },
  {
    icon: '💡',
    title: 'LED Lighting',
    description: 'Upgrade to efficient LED lighting and reduce unnecessary energy use.',
    link: '/led-lighting'
  },
  {
    icon: '💰',
    title: 'Rebates & Eligibility',
    description: 'Discover available energy rebates and check your eligibility.',
    link: '/rebates'
  }
];

function Services() {
  return (
    <section className="container py-5">

      <div className="text-center mb-5">
        <span className="badge bg-success mb-3">
          OUR SOLUTIONS
        </span>

        <h1 className="display-5 fw-bold">
          Our Energy Services
        </h1>

        <p className="text-secondary mt-3">
          Discover smarter energy solutions for your home and business.
          Save money while creating a sustainable future.
        </p>
      </div>

      <div className="row g-4">

        {services.map((service, index) => (
          <div className="col-md-6 col-lg-4" key={index}>

            <div className="card h-100 border-0 shadow-sm p-3">

              <div className="card-body">

                <div className="fs-1 mb-3">
                  {service.icon}
                </div>

                <h4 className="fw-bold">
                  {service.title}
                </h4>

                <p className="text-secondary mt-3">
                  {service.description}
                </p>

                <Link
                  to={service.link}
                  className="btn btn-outline-success mt-3"
                >
                  Learn More →
                </Link>

              </div>
            </div>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Services;
