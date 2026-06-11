import React from 'react';
import { useAdmin } from '../../contexts/AdminContext';

const AdminNavigation = ({ currentPage, setCurrentPage }) => {
  const { logout } = useAdmin();
  
  const navItems = [
    { id: 'admin-dashboard', label: 'Dashboard', icon: 'fa-tachometer-alt' },
    { id: 'admin-teams', label: 'Manage Teams', icon: 'fa-users' },
    { id: 'admin-players', label: 'Manage Players', icon: 'fa-user' },
    { id: 'admin-fixtures', label: 'Manage Fixtures', icon: 'fa-calendar-alt' },
    { id: 'admin-news', label: 'Manage News', icon: 'fa-newspaper' }
  ];

  const handleLogout = () => {
    logout();
    setCurrentPage('home');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-danger">
      <div className="container-fluid">
        <span className="navbar-brand mb-0 h6">
          <i className="fas fa-lock me-2"></i>
          Admin Panel
        </span>
        
        <div className="navbar-nav">
          {navItems.map(item => (
            <button
              key={item.id}
              type="button" // Added for accessibility
              className={`nav-link btn btn-link text-white ${currentPage === item.id ? 'active fw-bold' : ''}`}
              onClick={() => setCurrentPage(item.id)}
              aria-current={currentPage === item.id ? 'page' : undefined} // Accessibility
              style={{ color: currentPage === item.id ? '#fff' : '#fff', textDecoration: 'none' }}
            >
              <i className={`fas ${item.icon} me-2`}></i>
              {item.label}
            </button>
          ))}
        </div>
        
        <div className="navbar-nav">
          <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
            <i className="fas fa-sign-out-alt me-1"></i> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavigation;