import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-white py-4 mt-5">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h5 className="text-warning mb-0">
              <i className="fas fa-futbol me-2"></i>
              ACITY Football League
            </h5>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="mb-0 text-white small">
              © {currentYear} ACITY Football League. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;