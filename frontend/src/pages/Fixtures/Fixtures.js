import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

const Fixtures = () => {
  const [fixtures, setFixtures] = useState([]);
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [fixturesData, teamsData] = await Promise.all([
        api.fixtures.getAll(),
        api.teams.getAll()
      ]);
      
      setFixtures(fixturesData);
      setTeams(teamsData);
    } catch (err) {
      setError('Failed to load fixtures. Please try again later.');
      console.error('Error loading fixtures:', err);
    } finally {
      setLoading(false);
    }
  };

  const getTeamName = (teamId) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.name : 'Unknown Team';
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'scheduled': { class: 'bg-warning', icon: 'fa-clock', text: 'Scheduled' },
      'in-progress': { class: 'bg-primary', icon: 'fa-play', text: 'Live' },
      'completed': { class: 'bg-success', icon: 'fa-check', text: 'Completed' },
      'cancelled': { class: 'bg-danger', icon: 'fa-times', text: 'Cancelled' }
    };
    
    const config = statusConfig[status] || statusConfig.scheduled;
    return (
      <span className={`badge ${config.class}`}>
        <i className={`fas ${config.icon} me-1`}></i>
        {config.text}
      </span>
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return <LoadingSpinner message="Loading fixtures..." />;
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
          <button className="btn btn-outline-danger ms-3" onClick={loadData}>
            <i className="fas fa-redo me-1"></i>Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="row mb-4">
        <div className="col-12">
          <h2 className="text-center mb-4">
            <i className="fas fa-calendar-alt me-2 text-info"></i>
            League Fixtures
            <span className="badge bg-secondary ms-2">{fixtures.length}</span>
          </h2>
        </div>
      </div>

      {fixtures.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-calendar-alt fa-3x text-muted mb-3"></i>
          <h5 className="text-muted">No fixtures found</h5>
          <p className="text-muted">Fixtures will appear here once they are added to the league.</p>
        </div>
      ) : (
        <div className="row">
          {fixtures.map(fixture => (
            <div key={fixture.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                {fixture.imageUrl && (
                  <img 
                    src={`http://localhost:5001${fixture.imageUrl}`} 
                    className="card-img-top" 
                    alt="Match photo"
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                )}
                <div className="card-body">
                  <div className="text-center mb-3">
                    {getStatusBadge(fixture.status)}
                  </div>
                  
                  <div className="text-center mb-3">
                    <div className="row align-items-center">
                      <div className="col-5 text-end">
                        <h6 className="mb-0 fw-bold">{getTeamName(fixture.homeTeamId)}</h6>
                      </div>
                      <div className="col-2 text-center">
                        <span className="text-muted">vs</span>
                      </div>
                      <div className="col-5 text-start">
                        <h6 className="mb-0 fw-bold">{getTeamName(fixture.awayTeamId)}</h6>
                      </div>
                    </div>
                  </div>
                  
                  {fixture.score && (
                    <div className="text-center mb-3">
                      <span className="badge bg-dark fs-5">{fixture.score}</span>
                    </div>
                  )}
                  
                  <div className="text-center">
                    <div className="mb-2">
                      <i className="fas fa-calendar me-1 text-muted"></i>
                      <small className="text-muted">{formatDate(fixture.date)}</small>
                    </div>
                    <div className="mb-2">
                      <i className="fas fa-clock me-1 text-muted"></i>
                      <small className="text-muted">{fixture.time}</small>
                    </div>
                    <div>
                      <i className="fas fa-map-marker-alt me-1 text-muted"></i>
                      <small className="text-muted">{fixture.venue}</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Fixtures;