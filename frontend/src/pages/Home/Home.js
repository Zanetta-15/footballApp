import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { getImageUrl } from '../../utils/imageUtils';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

const Home = () => {
  const [data, setData] = useState({
    teams: [],
    players: [],
    fixtures: [],
    news: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [teams, players, fixtures, news] = await Promise.all([
        api.teams.getAll(),
        api.players.getAll(),
        api.fixtures.getAll(),
        api.news.getAll()
      ]);

      setData({
        teams,
        players,
        fixtures,
        news
      });
    } catch (err) {
      setError('Failed to load data. Please try again later.');
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  };

  const getTeamName = (teamId) => {
    const team = data.teams.find(t => t.id === teamId);
    return team ? team.name : 'Unknown Team';
  };

  const getTopScorers = () => {
    return data.players
      .sort((a, b) => b.goals - a.goals)
      .slice(0, 5);
  };

  const getRecentFixtures = () => {
    return data.fixtures
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 3);
  };

  const getLatestNews = () => {
    return data.news
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 3);
  };

  if (loading) {
    return <LoadingSpinner message="Loading football league data..." />;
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
      {/* Hero Section */}
      <div className="row mb-5">
        <div className="col-12">
          <div className="bg-primary text-white p-5 rounded-3 text-center" style={{ background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%)' }}>
            <h1 className="display-4 fw-bold">
              <i className="fas fa-futbol me-3"></i>
              ACITY Football League
            </h1>
            <div className="row mt-4">
              <div className="col-md-3">
                <div className="bg-white bg-opacity-25 p-3 rounded">
                  <h3 className="mb-0">{data.teams.length}</h3>
                  <small>Teams</small>
                </div>
              </div>
              <div className="col-md-3">
                <div className="bg-white bg-opacity-25 p-3 rounded">
                  <h3 className="mb-0">{data.players.length}</h3>
                  <small>Players</small>
                </div>
              </div>
              <div className="col-md-3">
                <div className="bg-white bg-opacity-25 p-3 rounded">
                  <h3 className="mb-0">{data.fixtures.length}</h3>
                  <small>Fixtures</small>
                </div>
              </div>
              <div className="col-md-3">
                <div className="bg-white bg-opacity-25 p-3 rounded">
                  <h3 className="mb-0">{data.news.length}</h3>
                  <small>News Articles</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Top Scorers */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="card h-100">
            <div className="card-header bg-success text-white">
              <h5 className="mb-0">
                <i className="fas fa-trophy me-2"></i>
                Top Scorers
              </h5>
            </div>
            <div className="card-body">
              {getTopScorers().length > 0 ? (
                <div className="list-group list-group-flush">
                  {getTopScorers().map((player, index) => (
                    <div key={player.id} className="list-group-item d-flex justify-content-between align-items-center">
                      <div className="d-flex align-items-center">
                        <span className="badge bg-success me-2">#{index + 1}</span>
                        <div className="d-flex align-items-center">
                          {player.imageUrl ? (
                            <img 
                              src={getImageUrl(player.imageUrl)} 
                              alt={player.name} 
                              className="rounded-circle me-2"
                              style={{ width: '30px', height: '30px', objectFit: 'cover' }}
                            />
                          ) : (
                            <i className="fas fa-user-circle me-2 text-muted"></i>
                          )}
                          <div>
                            <strong>{player.name}</strong>
                            <br />
                            <small className="text-muted">{getTeamName(player.teamId)}</small>
                          </div>
                        </div>
                      </div>
                      <span className="badge fs-6" style={{ background: 'linear-gradient(135deg, var(--secondary-color) 0%, #b91c1c 100%)', color: 'white' }}>{player.goals} goals</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted text-center py-3">No players found</p>
              )}
            </div>
          </div>
        </div>

        {/* Recent Fixtures */}
        <div className="col-md-6">
          <div className="card h-100">
            <div className="card-header text-white" style={{ background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)' }}>
              <h5 className="mb-0">
                <i className="fas fa-calendar-alt me-2"></i>
                Recent Fixtures
              </h5>
            </div>
            <div className="card-body">
              {getRecentFixtures().length > 0 ? (
                <div className="list-group list-group-flush">
                  {getRecentFixtures().map(fixture => (
                    <div key={fixture.id} className="list-group-item">
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="text-center flex-grow-1">
                          <div className="fw-bold">{getTeamName(fixture.homeTeamId)}</div>
                          <small className="text-muted">vs</small>
                          <div className="fw-bold">{getTeamName(fixture.awayTeamId)}</div>
                        </div>
                        <div className="text-end">
                          <div className="badge" style={{ background: 'linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%)', color: 'white' }}>{fixture.date}</div>
                          <br />
                          <small className="text-muted">{fixture.time}</small>
                          {fixture.score && (
                            <div className="badge mt-1" style={{ background: 'linear-gradient(135deg, var(--secondary-color) 0%, #b91c1c 100%)', color: 'white' }}>{fixture.score}</div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted text-center py-3">No fixtures found</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Latest News */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header bg-warning text-dark">
              <h5 className="mb-0">
                <i className="fas fa-newspaper me-2"></i>
                Latest News
              </h5>
            </div>
            <div className="card-body">
              {getLatestNews().length > 0 ? (
                <div className="row">
                  {getLatestNews().map(newsItem => (
                    <div key={newsItem.id} className="col-md-4 mb-3">
                      <div className="card h-100">
                        {newsItem.imageUrl && (
                          <img 
                            src={getImageUrl(newsItem.imageUrl)} 
                            className="card-img-top" 
                            alt="News"
                            style={{ height: '200px', objectFit: 'cover' }}
                          />
                        )}
                        <div className="card-body">
                          <h6 className="card-title">{newsItem.title}</h6>
                          <p className="card-text text-muted">
                            {newsItem.content.length > 100 
                              ? `${newsItem.content.substring(0, 100)}...` 
                              : newsItem.content
                            }
                          </p>
                          <small className="text-muted">{newsItem.date}</small>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted text-center py-3">No news articles found</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;