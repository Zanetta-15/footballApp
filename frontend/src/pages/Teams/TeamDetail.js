import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

const TeamDetail = ({ teamId, onBack }) => {
  const [team, setTeam] = useState(null);
  const [players, setPlayers] = useState([]);
  const [fixtures, setFixtures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (teamId) {
      loadTeamData();
    }
  }, [teamId]);

  const loadTeamData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [teamData, playersData, fixturesData] = await Promise.all([
        api.teams.getById(teamId),
        api.players.getByTeam(teamId),
        api.fixtures.getByTeam(teamId)
      ]);

      setTeam(teamData);
      setPlayers(playersData);
      setFixtures(fixturesData);
    } catch (err) {
      setError('Failed to load team data. Please try again later.');
      console.error('Error loading team data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getTeamName = (teamId) => {
    // This would need to be implemented in the API or we'd need to pass all teams
    return `Team ${teamId}`;
  };

  if (loading) {
    return <LoadingSpinner message="Loading team details..." />;
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
          <button className="btn btn-outline-danger ms-3" onClick={loadTeamData}>
            <i className="fas fa-redo me-1"></i>Retry
          </button>
        </div>
      </div>
    );
  }

  if (!team) {
    return (
      <div className="container mt-5">
        <div className="alert alert-warning" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          Team not found.
        </div>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      {/* Back Button */}
      <div className="mb-4">
        <button className="btn btn-outline-secondary" onClick={onBack}>
          <i className="fas fa-arrow-left me-2"></i>Back to Teams
        </button>
      </div>

      {/* Team Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card">
            <div className="card-body text-center">
              <div className="mb-3">
                {team.imageUrl ? (
                  <img 
                    src={`http://localhost:5001${team.imageUrl}`} 
                    alt={`${team.name} logo`} 
                    className="img-fluid rounded-circle"
                    style={{ width: '120px', height: '120px', objectFit: 'cover' }}
                  />
                ) : (
                  <div className="bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto"
                       style={{ width: '120px', height: '120px' }}>
                    <i className="fas fa-shield-alt fa-4x text-muted"></i>
                  </div>
                )}
              </div>
              
              <h2 className="card-title fw-bold">{team.name}</h2>
              <h4 className="text-muted mb-3">
                <span className="badge bg-primary fs-6">{team.shortName}</span>
              </h4>
              
              {team.manager && (
                <p className="mb-0">
                  <i className="fas fa-user-tie me-2 text-primary"></i>
                  <strong>Manager:</strong> {team.manager}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Team Stats */}
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">
                <i className="fas fa-chart-bar me-2"></i>Team Statistics
              </h5>
            </div>
            <div className="card-body">
              <div className="row text-center">
                <div className="col-4">
                  <div className="border-end">
                    <h4 className="text-success mb-0">{team.wins || 0}</h4>
                    <small className="text-muted">Wins</small>
                  </div>
                </div>
                <div className="col-4">
                  <div className="border-end">
                    <h4 className="text-warning mb-0">{team.draws || 0}</h4>
                    <small className="text-muted">Draws</small>
                  </div>
                </div>
                <div className="col-4">
                  <h4 className="text-danger mb-0">{team.losses || 0}</h4>
                  <small className="text-muted">Losses</small>
                </div>
              </div>
              
              <hr />
              
              <div className="text-center">
                <h3 className="text-primary mb-0">{team.points || 0}</h3>
                <small className="text-muted">Total Points</small>
              </div>
            </div>
          </div>
        </div>

        {/* Players */}
        <div className="col-md-8 mb-4">
          <div className="card">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">
                <i className="fas fa-users me-2"></i>Players ({players.length})
              </h5>
            </div>
            <div className="card-body">
              {players.length === 0 ? (
                <div className="text-center py-3">
                  <i className="fas fa-user-slash fa-2x text-muted mb-2"></i>
                  <p className="text-muted mb-0">No players found for this team.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Position</th>
                        <th>Goals</th>
                      </tr>
                    </thead>
                    <tbody>
                      {players.map(player => (
                        <tr key={player.id}>
                          <td className="fw-bold">{player.name}</td>
                          <td>
                            <span className="badge bg-info">{player.position}</span>
                          </td>
                          <td>
                            <span className="badge bg-warning">{player.goals || 0}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Fixtures */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header bg-info text-white">
              <h5 className="mb-0">
                <i className="fas fa-calendar-alt me-2"></i>Recent Fixtures
              </h5>
            </div>
            <div className="card-body">
              {fixtures.length === 0 ? (
                <div className="text-center py-3">
                  <i className="fas fa-calendar-times fa-2x text-muted mb-2"></i>
                  <p className="text-muted mb-0">No fixtures found for this team.</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-sm">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Opponent</th>
                        <th>Venue</th>
                        <th>Result</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {fixtures.slice(0, 5).map(fixture => (
                        <tr key={fixture.id}>
                          <td>
                            <div>
                              <strong>{fixture.date}</strong>
                            </div>
                            <small className="text-muted">{fixture.time}</small>
                          </td>
                          <td className="fw-bold">
                            {fixture.homeTeamId === teamId 
                              ? getTeamName(fixture.awayTeamId)
                              : getTeamName(fixture.homeTeamId)
                            }
                          </td>
                          <td>{fixture.venue}</td>
                          <td>
                            {fixture.score ? (
                              <span className="badge bg-dark fs-6">{fixture.score}</span>
                            ) : (
                              <span className="text-muted">-</span>
                            )}
                          </td>
                          <td>
                            <span className={`badge ${
                              fixture.status === 'completed' ? 'bg-success' :
                              fixture.status === 'in-progress' ? 'bg-primary' :
                              fixture.status === 'cancelled' ? 'bg-danger' : 'bg-warning'
                            }`}>
                              {fixture.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamDetail;
