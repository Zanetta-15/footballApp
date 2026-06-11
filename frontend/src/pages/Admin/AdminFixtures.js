import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import FixtureForm from '../../components/FixtureForm/FixtureForm';

const AdminFixtures = () => {
  const [fixtureList, setFixtureList] = useState([]);
  const [filteredFixtures, setFilteredFixtures] = useState([]);
  const [teamList, setTeamList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingFixture, setEditingFixture] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });

  // Load teams and fixtures from API
  useEffect(() => {
    loadTeams();
    loadFixtures();
  }, []);

  const loadTeams = async () => {
    try {
      const teams = await api.teams.getAll();
      setTeamList(teams);
    } catch (error) {
      console.error('Error loading teams:', error);
      showNotification('Error loading teams', 'error');
    }
  };

  const loadFixtures = async () => {
    try {
      const fixtures = await api.fixtures.getAll();
      setFixtureList(fixtures);
    } catch (error) {
      console.error('Error loading fixtures:', error);
      showNotification('Error loading fixtures', 'error');
    }
  };

  // Filter fixtures based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredFixtures(fixtureList);
    } else {
      const filtered = fixtureList.filter(fixture => {
        const homeTeam = getTeamName(fixture.homeTeamId).toLowerCase();
        const awayTeam = getTeamName(fixture.awayTeamId).toLowerCase();
        return (
          homeTeam.includes(searchTerm.toLowerCase()) ||
          awayTeam.includes(searchTerm.toLowerCase()) ||
          fixture.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
          fixture.date.toLowerCase().includes(searchTerm.toLowerCase())
        );
      });
      setFilteredFixtures(filtered);
    }
  }, [fixtureList, searchTerm, teamList]);

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: '' }), 3000);
  };

  const getTeamName = (teamId) => {
    const team = teamList.find(t => t.id === teamId);
    return team ? team.name : 'Unknown Team';
  };

  const handleAddFixture = () => {
    setEditingFixture(null);
    setShowModal(true);
  };

  const handleEditFixture = (fixture) => {
    setEditingFixture(fixture);
    setShowModal(true);
  };

  const handleDeleteFixture = async (fixtureId) => {
    const fixtureToDelete = fixtureList.find(fixture => fixture.id === fixtureId);
    const homeTeam = getTeamName(fixtureToDelete.homeTeamId);
    const awayTeam = getTeamName(fixtureToDelete.awayTeamId);
    
    if (window.confirm(`Are you sure you want to delete the fixture "${homeTeam} vs ${awayTeam}"? This action cannot be undone.`)) {
      try {
        await api.fixtures.delete(fixtureId);
        setFixtureList(prev => prev.filter(fixture => fixture.id !== fixtureId));
        showNotification(`Fixture "${homeTeam} vs ${awayTeam}" has been deleted successfully.`, 'success');
      } catch (error) {
        console.error('Error deleting fixture:', error);
        showNotification('Error deleting fixture', 'error');
      }
    }
  };

  const handleSaveFixture = async (fixtureData) => {
    try {
      const homeTeam = getTeamName(fixtureData.homeTeamId);
      const awayTeam = getTeamName(fixtureData.awayTeamId);
      
      if (editingFixture) {
        // Update existing fixture
        const updatedFixture = await api.fixtures.update(editingFixture.id, fixtureData);
        setFixtureList(prev => prev.map(fixture => 
          fixture.id === editingFixture.id ? updatedFixture : fixture
        ));
        showNotification(`Fixture "${homeTeam} vs ${awayTeam}" has been updated successfully.`, 'success');
      } else {
        // Add new fixture
        const newFixture = await api.fixtures.create(fixtureData);
        setFixtureList(prev => [...prev, newFixture]);
        showNotification(`Fixture "${homeTeam} vs ${awayTeam}" has been created successfully.`, 'success');
      }
    } catch (error) {
      console.error('Error saving fixture:', error);
      showNotification('Error saving fixture', 'error');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingFixture(null);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      'scheduled': { class: 'bg-warning', icon: 'fa-clock' },
      'in-progress': { class: 'bg-primary', icon: 'fa-play' },
      'completed': { class: 'bg-success', icon: 'fa-check' },
      'cancelled': { class: 'bg-danger', icon: 'fa-times' }
    };
    
    const config = statusConfig[status] || statusConfig.scheduled;
    return (
      <span className={`badge ${config.class}`}>
        <i className={`fas ${config.icon} me-1`}></i>
        {status}
      </span>
    );
  };

  return (
    <div>
      {/* Notification */}
      {notification.show && (
        <div className={`alert alert-${notification.type === 'error' ? 'danger' : notification.type} alert-dismissible fade show`} role="alert">
          {notification.message}
          <button type="button" className="btn-close" onClick={() => setNotification({ show: false, message: '', type: '' })}></button>
        </div>
      )}

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>
          <i className="fas fa-calendar-alt me-2"></i>
          Manage Fixtures
          <span className="badge bg-secondary ms-2">{fixtureList.length}</span>
        </h2>
        <button className="btn btn-info" onClick={handleAddFixture}>
          <i className="fas fa-plus me-2"></i>Add Fixture
        </button>
      </div>

      {/* Search Bar */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="input-group">
            <span className="input-group-text">
              <i className="fas fa-search"></i>
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search fixtures by teams, status, or date..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            {searchTerm && (
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => setSearchTerm('')}
              >
                <i className="fas fa-times"></i>
              </button>
            )}
          </div>
        </div>
        <div className="col-md-6">
          <small className="text-muted">
            Showing {filteredFixtures.length} of {fixtureList.length} fixtures
          </small>
        </div>
      </div>

      {filteredFixtures.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-calendar-alt fa-3x text-muted mb-3"></i>
          <h5 className="text-muted">
            {searchTerm ? 'No fixtures match your search' : 'No fixtures found'}
          </h5>
          <p className="text-muted">
            {searchTerm ? 'Try adjusting your search terms.' : 'Click "Add Fixture" to create your first fixture.'}
          </p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Photo</th>
                <th>Date & Time</th>
                <th>Home Team</th>
                <th>Away Team</th>
                <th>Status</th>
                <th>Score</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredFixtures.map(fixture => (
                <tr key={fixture.id}>
                  <td>
                    {fixture.imageUrl ? (
                      <img 
                        src={fixture.imageUrl} 
                        alt="Match photo" 
                        className="img-fluid rounded"
                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                      />
                    ) : (
                      <span className="text-muted">
                        <i className="fas fa-image"></i>
                      </span>
                    )}
                  </td>
                  <td>
                    <div>
                      <strong>{fixture.date}</strong>
                    </div>
                    <small className="text-muted">{fixture.time}</small>
                  </td>
                  <td className="fw-bold">{getTeamName(fixture.homeTeamId)}</td>
                  <td className="fw-bold">{getTeamName(fixture.awayTeamId)}</td>
                  <td>{getStatusBadge(fixture.status)}</td>
                  <td>
                    {fixture.score ? (
                      <span className="badge bg-dark fs-6">{fixture.score}</span>
                    ) : (
                      <span className="text-muted">-</span>
                    )}
                  </td>
                  <td>
                    <div className="btn-group" role="group">
                      <button 
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleEditFixture(fixture)}
                        title="Edit fixture"
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeleteFixture(fixture.id)}
                        title="Delete fixture"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <FixtureForm
        show={showModal}
        onClose={handleCloseModal}
        onSave={handleSaveFixture}
        editingFixture={editingFixture}
        teams={teamList}
      />
    </div>
  );
};

export default AdminFixtures;