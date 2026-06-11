import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import TeamForm from '../../components/TeamForm/TeamForm';

const AdminTeams = () => {
  const [teamList, setTeamList] = useState([]);
  const [filteredTeams, setFilteredTeams] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [loading, setLoading] = useState(true);

  // Load teams from API
  useEffect(() => {
    loadTeams();
  }, []);

  // Filter teams based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredTeams(teamList);
    } else {
      const filtered = teamList.filter(team =>
        team.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        team.shortName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        team.manager.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredTeams(filtered);
    }
  }, [teamList, searchTerm]);

  const loadTeams = async () => {
    try {
      setLoading(true);
      const teams = await api.teams.getAll();
      setTeamList(teams);
    } catch (error) {
      showNotification(`Error loading teams: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: '' }), 3000);
  };

  const handleAddTeam = () => {
    setEditingTeam(null);
    setShowModal(true);
  };

  const handleEditTeam = (team) => {
    setEditingTeam(team);
    setShowModal(true);
  };

  const handleDeleteTeam = async (teamId) => {
    const teamToDelete = teamList.find(team => team.id === teamId);
    if (window.confirm(`Are you sure you want to delete "${teamToDelete.name}"? This action cannot be undone.`)) {
      try {
        await api.teams.delete(teamId);
        setTeamList(prev => prev.filter(team => team.id !== teamId));
        showNotification(`Team "${teamToDelete.name}" has been deleted successfully.`, 'success');
      } catch (error) {
        showNotification(`Error deleting team: ${error.message}`, 'error');
      }
    }
  };

  const handleSaveTeam = async (teamData) => {
    try {
      if (editingTeam) {
        // Update existing team
        const updatedTeam = await api.teams.update(editingTeam.id, teamData);
        setTeamList(prev => prev.map(team => 
          team.id === updatedTeam.id ? updatedTeam : team
        ));
        showNotification(`Team "${updatedTeam.name}" has been updated successfully.`, 'success');
      } else {
        // Add new team
        const newTeam = await api.teams.create(teamData);
        setTeamList(prev => [...prev, newTeam]);
        showNotification(`Team "${newTeam.name}" has been created successfully.`, 'success');
      }
    } catch (error) {
      showNotification(`Error saving team: ${error.message}`, 'error');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingTeam(null);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading teams...</p>
      </div>
    );
  }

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
          <i className="fas fa-users me-2"></i>
          Manage Teams
          <span className="badge bg-secondary ms-2">{teamList.length}</span>
        </h2>
        <button className="btn btn-primary" onClick={handleAddTeam}>
          <i className="fas fa-plus me-2"></i>Add Team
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
              placeholder="Search teams by name, short name, or manager..."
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
            Showing {filteredTeams.length} of {teamList.length} teams
          </small>
        </div>
      </div>

      {filteredTeams.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-users fa-3x text-muted mb-3"></i>
          <h5 className="text-muted">
            {searchTerm ? 'No teams match your search' : 'No teams found'}
          </h5>
          <p className="text-muted">
            {searchTerm ? 'Try adjusting your search terms.' : 'Click "Add Team" to create your first team.'}
          </p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Logo</th>
                <th>Name</th>
                <th>Short Name</th>
                <th>Manager</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeams.map(team => (
                <tr key={team.id}>
                  <td className="fs-4">
                    {team.imageUrl ? (
                      <img 
                        src={`http://localhost:5001${team.imageUrl}`} 
                        alt={`${team.name} logo`} 
                        className="img-fluid rounded"
                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                      />
                    ) : (
                      <span className="text-muted">
                        <i className="fas fa-image"></i>
                      </span>
                    )}
                  </td>
                  <td className="fw-bold">{team.name}</td>
                  <td>
                    <span className="badge bg-secondary">{team.shortName}</span>
                  </td>
                  <td>{team.manager}</td>
                  <td>
                    <div className="btn-group" role="group">
                      <button 
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleEditTeam(team)}
                        title="Edit team"
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeleteTeam(team.id)}
                        title="Delete team"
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

      <TeamForm
        show={showModal}
        onClose={handleCloseModal}
        onSave={handleSaveTeam}
        editingTeam={editingTeam}
        existingTeams={teamList}
      />
    </div>
  );
};

export default AdminTeams;