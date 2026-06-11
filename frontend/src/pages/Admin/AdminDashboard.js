import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';

const AdminDashboard = ({ setCurrentPage }) => {
  const [stats, setStats] = useState({
    teams: 0,
    players: 0,
    fixtures: 0,
    news: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      setLoading(true);
      const [teams, players, fixtures, news] = await Promise.all([
        api.teams.getAll(),
        api.players.getAll(),
        api.fixtures.getAll(),
        api.news.getAll()
      ]);

      setStats({
        teams: teams.length,
        players: players.length,
        fixtures: fixtures.length,
        news: news.length
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickAction = (page) => {
    setCurrentPage(page);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="fas fa-tachometer-alt me-2"></i>
          Admin Dashboard
        </h2>
        <button className="btn btn-outline-primary" onClick={loadStats}>
          <i className="fas fa-sync-alt me-2"></i>Refresh
        </button>
      </div>

      <div className="row">
        <div className="col-md-3 mb-4">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="card-title">Teams</h5>
                  <h3 className="mb-0">{stats.teams}</h3>
                </div>
                <i className="fas fa-users fa-2x"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card bg-success text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="card-title">Players</h5>
                  <h3 className="mb-0">{stats.players}</h3>
                </div>
                <i className="fas fa-user fa-2x"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card bg-info text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="card-title">Fixtures</h5>
                  <h3 className="mb-0">{stats.fixtures}</h3>
                </div>
                <i className="fas fa-calendar-alt fa-2x"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3 mb-4">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <div>
                  <h5 className="card-title">News</h5>
                  <h3 className="mb-0">{stats.news}</h3>
                </div>
                <i className="fas fa-newspaper fa-2x"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card mt-4">
        <div className="card-header">
          <h5 className="mb-0">Quick Actions</h5>
        </div>
        <div className="card-body">
          <div className="row">
            <div className="col-md-3 mb-3">
              <button 
                className="btn btn-primary text-white w-100"
                onClick={() => handleQuickAction('admin-teams')}
              >
                <i className="fas fa-plus me-2"></i>Add Team
              </button>
            </div>
            <div className="col-md-3 mb-3">
              <button 
                className="btn btn-success text-white w-100"
                onClick={() => handleQuickAction('admin-players')}
              >
                <i className="fas fa-plus me-2"></i>Add Player
              </button>
            </div>
            <div className="col-md-3 mb-3">
              <button 
                className="btn btn-info text-white w-100"
                onClick={() => handleQuickAction('admin-fixtures')}
              >
                <i className="fas fa-plus me-2"></i>Add Fixture
              </button>
            </div>
            <div className="col-md-3 mb-3">
              <button 
                className="btn btn-warning text-white w-100"
                onClick={() => handleQuickAction('admin-news')}
              >
                <i className="fas fa-plus me-2"></i>Add News
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;