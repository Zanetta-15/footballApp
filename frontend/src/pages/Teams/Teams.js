import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { getImageUrl } from '../../utils/imageUtils';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';
import TeamDetail from './TeamDetail';

const Teams = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTeamId, setSelectedTeamId] = useState(null);

  useEffect(() => {
    loadTeams();
  }, []);

  const loadTeams = async () => {
    try {
      setLoading(true);
      setError(null);
      const teamsData = await api.teams.getAll();
      setTeams(teamsData);
    } catch (err) {
      setError('Failed to load teams. Please try again later.');
      console.error('Error loading teams:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleTeamClick = (teamId) => {
    setSelectedTeamId(teamId);
  };

  const handleBackToTeams = () => {
    setSelectedTeamId(null);
  };

  if (selectedTeamId) {
    return <TeamDetail teamId={selectedTeamId} onBack={handleBackToTeams} />;
  }

  if (loading) {
    return <LoadingSpinner message="Loading teams..." />;
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
          <button className="btn btn-outline-danger ms-3" onClick={loadTeams}>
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
            <i className="fas fa-shield-alt me-2 text-primary"></i>
            League Teams
            <span className="badge bg-secondary ms-2">{teams.length}</span>
          </h2>
        </div>
      </div>

      {teams.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-shield-alt fa-3x text-muted mb-3"></i>
          <h5 className="text-muted">No teams found</h5>
          <p className="text-muted">Teams will appear here once they are added to the league.</p>
        </div>
      ) : (
        <div className="row">
          {teams.map(team => (
            <div key={team.id} className="col-md-6 col-lg-4 mb-4">
              <div 
                className="card h-100 shadow-sm cursor-pointer" 
                onClick={() => handleTeamClick(team.id)}
                style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
                onMouseEnter={(e) => e.target.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
              >
                <div className="card-body text-center">
                  <div className="mb-3">
                    {team.imageUrl ? (
                      <img 
                        src={getImageUrl(team.imageUrl)} 
                        alt={`${team.name} logo`} 
                        className="img-fluid rounded-circle"
                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                      />
                    ) : (
                      <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto"
                           style={{ width: '100px', height: '100px' }}>
                        <i className="fas fa-shield-alt fa-3x text-muted"></i>
                      </div>
                    )}
                  </div>
                  
                  <h5 className="card-title fw-bold">{team.name}</h5>
                  <h6 className="card-subtitle mb-3 text-muted">
                    <span className="badge bg-primary">{team.shortName}</span>
                  </h6>
                  
                  {team.manager && (
                    <p className="card-text">
                      <i className="fas fa-user-tie me-2 text-primary"></i>
                      <strong>Manager:</strong> {team.manager}
                    </p>
                  )}
                  
                  <div className="row text-center mt-3">
                    <div className="col-4">
                      <div className="border-end">
                        <h6 className="text-success mb-0">{team.wins || 0}</h6>
                        <small className="text-muted">Wins</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="border-end">
                        <h6 className="text-warning mb-0">{team.draws || 0}</h6>
                        <small className="text-muted">Draws</small>
                      </div>
                    </div>
                    <div className="col-4">
                      <h6 className="text-danger mb-0">{team.losses || 0}</h6>
                      <small className="text-muted">Losses</small>
                    </div>
                  </div>
                  
                  <div className="mt-3">
                    <span className="badge bg-success fs-6">
                      Points: {team.points || 0}
                    </span>
                  </div>
                  
                  <div className="mt-3">
                    <small className="text-muted">
                      <i className="fas fa-mouse-pointer me-1"></i>
                      Click to view details
                    </small>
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

export default Teams;