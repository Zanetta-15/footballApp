import React, { useState } from 'react';
import { useAdmin } from '../../contexts/AdminContext';

const Login = ({ setCurrentPage }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAdmin();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (login(username, password)) {
      setCurrentPage('admin-dashboard');
    } else {
      setError('Invalid credentials. Please check your username and password.');
    }
  };

  const handleBack = () => {
    setCurrentPage('home');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-4">
        <div className="card shadow">
          <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
            <button className="btn btn-sm btn-light" onClick={handleBack}>
              <i className="fas fa-arrow-left"></i>
            </button>
            <h5 className="mb-0">Admin Login</h5>
            <div style={{width: '34px'}}></div> {/* Spacer for balance */}
          </div>
          <div className="card-body p-4">
            <form onSubmit={handleSubmit}>
              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}
              
              <div className="mb-3">
                <label htmlFor="username" className="form-label">Username</label>
                <input
                  type="text"
                  className="form-control"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  placeholder="Enter username"
                />
              </div>
              
              <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter password"
                />
              </div>
              
              <button type="submit" className="btn btn-primary w-100 mb-3">
                <i className="fas fa-sign-in-alt me-2"></i>
                Login
              </button>
            </form>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;