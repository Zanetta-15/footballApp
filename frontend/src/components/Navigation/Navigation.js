import React from 'react';

const Navigation = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: 'fa-home', color: 'primary' },
    { id: 'teams', label: 'Teams', icon: 'fa-users', color: 'success' },
    { id: 'players', label: 'Players', icon: 'fa-user', color: 'info' },
    { id: 'fixtures', label: 'Fixtures', icon: 'fa-calendar-alt', color: 'warning' },
    { id: 'standings', label: 'Standings', icon: 'fa-trophy', color: 'danger' },
    { id: 'news', label: 'News', icon: 'fa-newspaper', color: 'secondary' },
    { id: 'login', label: 'Admin', icon: 'fa-lock', color: 'dark' }
  ];

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark py-3">
      <div className="container-fluid">
        <div className="navbar-nav w-100 justify-content-center">
          {navItems.map(item => (
            <button
              key={item.id}
              className={`nav-link btn btn-link d-flex flex-column align-items-center justify-content-center ${
                currentPage === item.id ? 'active' : ''
              }`}
              onClick={() => setCurrentPage(item.id)}
              style={{ minWidth: '100px' }}
            >
              <i className={`fas ${item.icon} fa-lg mb-1`}></i>
              <span className="small">{item.label}</span>
              {currentPage === item.id && (
                <div className="active-indicator"></div>
              )}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;