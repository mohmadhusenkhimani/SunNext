
import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-3 py-3">
      <div className="container">

        <Link to="/" className="navbar-brand fw-bold fs-4 text-success">
          <span className="me-2">☀</span>
          SunNext
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#sunNextNavbar"
          aria-controls="sunNextNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="sunNextNavbar">
          <div className="navbar-nav ms-auto align-items-lg-center gap-lg-3">

            <NavLink className="nav-link" to="/">Home</NavLink>
            <NavLink className="nav-link" to="/solar-panels">Solar Panels</NavLink>
            <NavLink className="nav-link" to="/solar-batteries">Batteries</NavLink>
            <NavLink className="nav-link" to="/services">Services</NavLink>
            <NavLink className="nav-link" to="/rebates">Rebates</NavLink>

            <Link to="/check-eligibility" className="btn btn-success px-3">
              Check Eligibility
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}

export default Header;
