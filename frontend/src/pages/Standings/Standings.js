import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

const Standings = () => {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
      setError('Failed to load standings. Please try again later.');
      console.error('Error loading standings:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (team) => {
    const wins = team.wins || 0;
    const draws = team.draws || 0;
    const losses = team.losses || 0;
    const points = team.points || 0;
    const matchesPlayed = wins + draws + losses;
    
    return {
      wins,
      draws,
      losses,
      points,
      matchesPlayed
    };
  };

  const sortedTeams = teams
    .map(team => ({
      ...team,
      ...calculateStats(team)
    }))
    .sort((a, b) => {
      // Sort by points (descending)
      if (b.points !== a.points) {
        return b.points - a.points;
      }
      // If points are equal, sort by goal difference (if available)
      if (b.goalDifference !== a.goalDifference) {
        return (b.goalDifference || 0) - (a.goalDifference || 0);
      }
      // If goal difference is equal, sort by wins
      return b.wins - a.wins;
    });

  if (loading) {
    return <LoadingSpinner message="Loading standings..." />;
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
            <i className="fas fa-trophy me-2 text-warning"></i>
            League Standings
            <span className="badge bg-secondary ms-2">{teams.length}</span>
          </h2>
        </div>
      </div>

      {teams.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-trophy fa-3x text-muted mb-3"></i>
          <h5 className="text-muted">No teams found</h5>
          <p className="text-muted">Standings will appear here once teams are added to the league.</p>
        </div>
      ) : (
        <div className="card shadow">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">
              <i className="fas fa-table me-2"></i>
              Current League Table
            </h5>
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="table-dark">
                  <tr>
                    <th className="text-center" style={{ width: '60px' }}>Pos</th>
                    <th>Team</th>
                    <th className="text-center">P</th>
                    <th className="text-center">W</th>
                    <th className="text-center">D</th>
                    <th className="text-center">L</th>
                    <th className="text-center">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedTeams.map((team, index) => (
                    <tr key={team.id} className={index < 3 ? 'table-success' : ''}>
                      <td className="text-center fw-bold">
                        {index + 1}
                        {index === 0 && <i className="fas fa-crown text-warning ms-1"></i>}
                        {index === 1 && <i className="fas fa-medal text-secondary ms-1"></i>}
                        {index === 2 && <i className="fas fa-medal text-warning ms-1"></i>}
                      </td>
                      <td>
                        <div className="d-flex align-items-center">
                          {team.imageUrl ? (
                            <img 
                              src={`http://localhost:5001${team.imageUrl}`} 
                              alt={`${team.name} logo`} 
                              className="rounded-circle me-2"
                              style={{ width: '30px', height: '30px', objectFit: 'cover' }}
                            />
                          ) : (
                            <div className="bg-light rounded-circle d-flex align-items-center justify-content-center me-2"
                                 style={{ width: '30px', height: '30px' }}>
                              <i className="fas fa-shield-alt text-muted"></i>
                            </div>
                          )}
                          <span className="fw-bold">{team.name}</span>
                        </div>
                      </td>
                      <td className="text-center">{team.matchesPlayed}</td>
                      <td className="text-center text-success fw-bold">{team.wins}</td>
                      <td className="text-center text-warning">{team.draws}</td>
                      <td className="text-center text-danger">{team.losses}</td>
                      <td className="text-center fw-bold fs-5 text-primary">{team.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h6 className="mb-0">
                <i className="fas fa-info-circle me-2"></i>
                Legend
              </h6>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-4">
                  <div className="d-flex align-items-center">
                    <i className="fas fa-crown text-warning me-2"></i>
                    <small>1st Place - Champion</small>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="d-flex align-items-center">
                    <i className="fas fa-medal text-secondary me-2"></i>
                    <small>2nd Place - Runner-up</small>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="d-flex align-items-center">
                    <i className="fas fa-medal text-warning me-2"></i>
                    <small>3rd Place - Bronze</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Standings;