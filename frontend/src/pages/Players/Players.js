import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { getImageUrl } from '../../utils/imageUtils';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

const Players = () => {
  const [players, setPlayers] = useState([]);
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
      
      const [playersData, teamsData] = await Promise.all([
        api.players.getAll(),
        api.teams.getAll()
      ]);
      
      setPlayers(playersData);
      setTeams(teamsData);
    } catch (err) {
      setError('Failed to load players. Please try again later.');
      console.error('Error loading players:', err);
    } finally {
      setLoading(false);
    }
  };

  const getTeamName = (teamId) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.name : 'Unknown Team';
  };

  const getPositionBadge = (position) => {
    const positionConfig = {
      'Goalkeeper': { class: 'bg-secondary', icon: 'fa-hand-paper' },
      'Defender': { class: 'bg-warning', icon: 'fa-shield-alt' },
      'Midfielder': { class: 'bg-primary', icon: 'fa-running' },
      'Forward': { class: 'bg-danger', icon: 'fa-bullseye' }
    };
    
    const config = positionConfig[position] || positionConfig['Forward'];
    return (
      <span className={`badge ${config.class}`}>
        <i className={`fas ${config.icon} me-1`}></i>
        {position}
      </span>
    );
  };

  if (loading) {
    return <LoadingSpinner message="Loading players..." />;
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
            <i className="fas fa-users me-2 text-success"></i>
            League Players
            <span className="badge bg-secondary ms-2">{players.length}</span>
          </h2>
        </div>
      </div>

      {players.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-users fa-3x text-muted mb-3"></i>
          <h5 className="text-muted">No players found</h5>
          <p className="text-muted">Players will appear here once they are added to the league.</p>
        </div>
      ) : (
        <div className="row">
          {players.map(player => (
            <div key={player.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    {player.imageUrl ? (
                      <img 
                        src={getImageUrl(player.imageUrl)} 
                        alt={`${player.name} photo`} 
                        className="img-fluid rounded-circle"
                        style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                      />
                    ) : (
                      <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto"
                           style={{ width: '120px', height: '120px' }}>
                        <i className="fas fa-user fa-3x text-muted"></i>
                      </div>
                    )}
                  </div>
                  
                  <h5 className="card-title fw-bold">{player.name}</h5>
                  
                  <div className="mb-2">
                    {getPositionBadge(player.position)}
                  </div>
                  
                  <p className="text-muted mb-3">
                    <i className="fas fa-shield-alt me-1"></i>
                    {getTeamName(player.teamId)}
                  </p>
                  
                  <div className="d-flex justify-content-center">
                    <div className="text-center me-4">
                      <h4 className="text-success mb-0">{player.goals}</h4>
                      <small className="text-muted">Goals</small>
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

export default Players;