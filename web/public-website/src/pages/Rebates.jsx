
import React from 'react';
import { Link } from 'react-router-dom';

function Rebates() {
  const programs = [
    {
      icon: '☀️',
      title: 'Solar Panel Rebate',
      amount: 'Up to $1,400',
      description:
        'Eligible Victorian households may receive a rebate towards an approved solar panel installation.',
      link: 'https://www.solar.vic.gov.au/solar-panel-rebate'
    },
    {
      icon: '🚿',
      title: 'Hot Water Rebate',
      amount: 'Up to $1,400',
      description:
        'Eligible households may receive up to $1,000 for approved products, or up to $1,400 for eligible locally made products.',
      link: 'https://www.solar.vic.gov.au/solar-homes-program'
    },
    {
      icon: '⚡',
      title: 'Victorian Energy Upgrades',
      amount: 'Available discounts',
      description:
        'Eligible households and businesses may access discounts on approved energy-efficient products and upgrades.',
      link: 'https://www.energy.vic.gov.au/victorian-energy-upgrades/about-the-veu-program'
    }
  ];

  return (
    <>
      <section className="bg-light py-5">
        <div className="container py-4 text-center">
          <span className="badge bg-success mb-3">
            GOVERNMENT ENERGY INCENTIVES
          </span>

          <h1 className="display-4 fw-bold">
            Save More with Energy
            <span className="text-success"> Rebates</span>
          </h1>

          <p className="lead text-secondary mt-3 mx-auto"
            style={{ maxWidth: '750px' }}>
            Discover Victorian energy upgrade programs and government
            incentives that may help reduce the cost of improving your
            home's energy efficiency.
          </p>

          <Link
            to="/check-eligibility"
            className="btn btn-success btn-lg mt-3"
          >
            Check Your Eligibility
          </Link>
        </div>
      </section>

      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Available Rebate Programs</h2>
          <p className="text-secondary">
            Explore available government programs and incentives.
          </p>
        </div>

        <div className="row g-4">
          {programs.map((program, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="card border-0 shadow-sm h-100 p-3">
                <div className="card-body">
                  <div className="display-4 mb-3">
                    {program.icon}
                  </div>

                  <h4 className="fw-bold">{program.title}</h4>

                  <h5 className="text-success fw-bold mt-3">
                    {program.amount}
                  </h5>

                  <p className="text-secondary mt-3">
                    {program.description}
                  </p>

                  <a
                    href={program.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-success mt-2"
                  >
                    Official Information →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-light py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Who Can Be Eligible?</h2>
            <p className="text-secondary">
              Eligibility depends on the selected program and property.
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="bg-white rounded-3 shadow-sm p-4 h-100">
                <div className="fs-1">🏡</div>
                <h5 className="fw-bold mt-3">Property Requirements</h5>
                <p className="text-secondary mb-0">
                  Your property type, location and previous upgrades
                  may affect eligibility.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 shadow-sm p-4 h-100">
                <div className="fs-1">📋</div>
                <h5 className="fw-bold mt-3">Income Requirements</h5>
                <p className="text-secondary mb-0">
                  Some Solar Homes rebates have household income
                  requirements and other conditions.
                </p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="bg-white rounded-3 shadow-sm p-4 h-100">
                <div className="fs-1">🔧</div>
                <h5 className="fw-bold mt-3">Approved Products</h5>
                <p className="text-secondary mb-0">
                  Products and installations must meet the relevant
                  government program requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5 text-center">
        <h2 className="fw-bold">Find Out What You May Qualify For</h2>

        <p className="text-secondary mt-3">
          Complete our enquiry form and our team can help you understand
          the next steps.
        </p>

        <Link
          to="/check-eligibility"
          className="btn btn-success btn-lg mt-3"
        >
          Check Eligibility
        </Link>

        <p className="small text-secondary mt-3">
          SunNext does not determine or guarantee government rebate approval.
          Final eligibility is confirmed by the relevant government program.
        </p>
      </section>
    </>
  );
}

export default Rebates;
