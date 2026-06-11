import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import PlayerForm from '../../components/PlayerForm/PlayerForm';

const AdminPlayers = () => {
  const [playerList, setPlayerList] = useState([]);
  const [filteredPlayers, setFilteredPlayers] = useState([]);
  const [teamList, setTeamList] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [loading, setLoading] = useState(true);

  // Load players and teams from API
  useEffect(() => {
    loadData();
  }, []);

  // Filter players based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredPlayers(playerList);
    } else {
      const filtered = playerList.filter(player => {
        const teamName = getTeamName(player.teamId).toLowerCase();
        return (
          player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          player.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
          teamName.includes(searchTerm.toLowerCase())
        );
      });
      setFilteredPlayers(filtered);
    }
  }, [playerList, searchTerm, teamList]);

  const loadData = async () => {
    try {
      setLoading(true);
      const [players, teams] = await Promise.all([
        api.players.getAll(),
        api.teams.getAll()
      ]);
      setPlayerList(players);
      setTeamList(teams);
    } catch (error) {
      showNotification(`Error loading data: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: '' }), 3000);
  };

  const getTeamName = (teamId) => {
    const team = teamList.find(t => t.id === teamId);
    return team ? team.name : 'Unknown Team';
  };

  const handleAddPlayer = () => {
    setEditingPlayer(null);
    setShowModal(true);
  };

  const handleEditPlayer = (player) => {
    setEditingPlayer(player);
    setShowModal(true);
  };

  const handleDeletePlayer = async (playerId) => {
    const playerToDelete = playerList.find(player => player.id === playerId);
    if (window.confirm(`Are you sure you want to delete "${playerToDelete.name}"? This action cannot be undone.`)) {
      try {
        await api.players.delete(playerId);
        setPlayerList(prev => prev.filter(player => player.id !== playerId));
        showNotification(`Player "${playerToDelete.name}" has been deleted successfully.`, 'success');
      } catch (error) {
        showNotification(`Error deleting player: ${error.message}`, 'error');
      }
    }
  };

  const handleSavePlayer = async (playerData) => {
    try {
      if (editingPlayer) {
        // Update existing player
        const updatedPlayer = await api.players.update(editingPlayer.id, playerData);
        setPlayerList(prev => prev.map(player => 
          player.id === updatedPlayer.id ? updatedPlayer : player
        ));
        showNotification(`Player "${updatedPlayer.name}" has been updated successfully.`, 'success');
      } else {
        // Add new player
        const newPlayer = await api.players.create(playerData);
        setPlayerList(prev => [...prev, newPlayer]);
        showNotification(`Player "${newPlayer.name}" has been created successfully.`, 'success');
      }
    } catch (error) {
      showNotification(`Error saving player: ${error.message}`, 'error');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingPlayer(null);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading players...</p>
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
          <i className="fas fa-user me-2"></i>
          Manage Players
          <span className="badge bg-secondary ms-2">{playerList.length}</span>
        </h2>
        <button className="btn btn-success" onClick={handleAddPlayer}>
          <i className="fas fa-plus me-2"></i>Add Player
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
              placeholder="Search players by name, position, or team..."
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
            Showing {filteredPlayers.length} of {playerList.length} players
          </small>
        </div>
      </div>

      {filteredPlayers.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-user fa-3x text-muted mb-3"></i>
          <h5 className="text-muted">
            {searchTerm ? 'No players match your search' : 'No players found'}
          </h5>
          <p className="text-muted">
            {searchTerm ? 'Try adjusting your search terms.' : 'Click "Add Player" to create your first player.'}
          </p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Photo</th>
                <th>Name</th>
                <th>Position</th>
                <th>Team</th>
                <th>Goals</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlayers.map(player => (
                <tr key={player.id}>
                  <td>
                    {player.imageUrl ? (
                      <img 
                        src={`http://localhost:5001${player.imageUrl}`} 
                        alt={`${player.name} photo`} 
                        className="img-fluid rounded"
                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                      />
                    ) : (
                      <span className="text-muted">
                        <i className="fas fa-user"></i>
                      </span>
                    )}
                  </td>
                  <td className="fw-bold">{player.name}</td>
                  <td>
                    <span className={`badge ${
                      player.position === 'Forward' ? 'bg-danger' :
                      player.position === 'Midfielder' ? 'bg-primary' :
                      player.position === 'Defender' ? 'bg-warning' : 'bg-secondary'
                    }`}>
                      {player.position}
                    </span>
                  </td>
                  <td>{getTeamName(player.teamId)}</td>
                  <td>
                    <span className="badge bg-success">{player.goals}</span>
                  </td>
                  <td>
                    <div className="btn-group" role="group">
                      <button 
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleEditPlayer(player)}
                        title="Edit player"
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeletePlayer(player.id)}
                        title="Delete player"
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

      <PlayerForm
        show={showModal}
        onClose={handleCloseModal}
        onSave={handleSavePlayer}
        editingPlayer={editingPlayer}
        teams={teamList}
      />
    </div>
  );
};

export default AdminPlayers;