import React from 'react';

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-4 mt-5">
      <div className="container">
        <h5 className="fw-bold">SunNext</h5>

        <p className="mb-2">
          Smart Solar Energy Solutions for Everyone.
        </p>

        <p className="mb-0">
          &copy; {new Date().getFullYear()} SunNext.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
