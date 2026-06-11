import React from 'react';
import { useAdmin } from '../../contexts/AdminContext';

const Header = ({ setCurrentPage }) => {
  const { isAdmin, logout } = useAdmin();

  const handleAdminAction = () => {
    if (isAdmin) {
      logout();
    } else {
      setCurrentPage('login');
    }
  };

  return (
    <header className="bg-primary text-white p-4 shadow-lg">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center">
          <div className="header-logo me-3">
            <img src="/lf.png" alt="Football League Logo" style={{ height: '48px', width: 'auto' }} />
          </div>
          <div>
            <h1 className="h2 mb-0 fw-bold">
              {isAdmin && <i className="fas fa-lock me-2 text-warning"></i>}
              ACITY Football League
            </h1>
          </div>
        </div>
        
        <div className="header-actions">
          <button 
            className={`btn ${isAdmin ? 'btn-outline-light' : 'btn-light'} btn-lg px-4`}
            onClick={handleAdminAction}
          >
            {isAdmin ? (
              <>
                <i className="fas fa-sign-out-alt me-2"></i>
                <span className="d-none d-sm-inline">Logout</span>
              </>
            ) : (
              <>
                <i className="fas fa-user me-2"></i>
                <span className="d-none d-sm-inline">Admin Login</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;