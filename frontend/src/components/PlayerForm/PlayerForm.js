import React, { useState, useEffect } from 'react';

const PlayerForm = ({ show, onClose, onSave, editingPlayer, teams = [] }) => {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    teamId: '',
    goals: 0
  });

  const [errors, setErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const positions = ['Goalkeeper', 'Defender', 'Midfielder', 'Forward'];

  // Reset form when editing player changes
  useEffect(() => {
    if (editingPlayer) {
      setFormData({
        name: editingPlayer.name,
        position: editingPlayer.position,
        teamId: editingPlayer.teamId.toString(),
        goals: editingPlayer.goals.toString()
      });
      // Set image preview if player has an image
      if (editingPlayer.imageUrl) {
        setImagePreview(`http://localhost:5001${editingPlayer.imageUrl}`);
      } else {
        setImagePreview(null);
      }
    } else {
      setFormData({
        name: '',
        position: '',
        teamId: '',
        goals: '0'
      });
      setImagePreview(null);
    }
    setImageFile(null);
    setErrors({});
  }, [editingPlayer]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({
          ...prev,
          image: 'Please select a valid image file'
        }));
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          image: 'Image size must be less than 5MB'
        }));
        return;
      }

      setImageFile(file);
      setErrors(prev => ({ ...prev, image: '' }));

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setErrors(prev => ({ ...prev, image: '' }));
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Player name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Player name must be at least 2 characters long';
    }
    
    if (!formData.position) {
      newErrors.position = 'Position is required';
    }
    
    if (!formData.teamId) {
      newErrors.teamId = 'Team is required';
    }
    
    if (formData.goals < 0) {
      newErrors.goals = 'Goals cannot be negative';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const playerData = {
        ...formData,
        name: formData.name.trim(),
        teamId: parseInt(formData.teamId),
        goals: parseInt(formData.goals)
      };

      // Add image file if selected
      if (imageFile) {
        playerData.image = imageFile;
      }
      
      onSave(playerData);
      onClose();
    }
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header bg-success text-white">
            <h5 className="modal-title">
              <i className={`fas ${editingPlayer ? 'fa-edit' : 'fa-plus'} me-2`}></i>
              {editingPlayer ? 'Edit Player' : 'Add New Player'}
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Player Photo</label>
                    <input
                      type="file"
                      className={`form-control ${errors.image ? 'is-invalid' : ''}`}
                      accept="image/*"
                      onChange={handleImageChange}
                    />
                    {errors.image && <div className="invalid-feedback">{errors.image}</div>}
                    <div className="form-text">Max size: 5MB. Supported formats: JPG, PNG, GIF</div>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Photo Preview</label>
                    <div className="text-center border rounded py-3 bg-light" style={{ minHeight: '120px' }}>
                      {imagePreview ? (
                        <div className="position-relative">
                          <img 
                            src={imagePreview} 
                            alt="Player photo" 
                            className="img-fluid rounded" 
                            style={{ maxHeight: '100px', maxWidth: '100px' }}
                          />
                          <button
                            type="button"
                            className="btn btn-sm btn-danger position-absolute top-0 end-0"
                            onClick={removeImage}
                            style={{ transform: 'translate(50%, -50%)' }}
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                      ) : (
                        <div className="text-muted">
                          <i className="fas fa-user fa-3x mb-2"></i>
                          <p className="mb-0">No photo selected</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Player Name *</label>
                <input
                  type="text"
                  className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter player name"
                  maxLength="50"
                />
                {errors.name && <div className="invalid-feedback">{errors.name}</div>}
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Position *</label>
                    <select
                      className={`form-select ${errors.position ? 'is-invalid' : ''}`}
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                    >
                      <option value="">Select position</option>
                      {positions.map(position => (
                        <option key={position} value={position}>{position}</option>
                      ))}
                    </select>
                    {errors.position && <div className="invalid-feedback">{errors.position}</div>}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Team *</label>
                    <select
                      className={`form-select ${errors.teamId ? 'is-invalid' : ''}`}
                      name="teamId"
                      value={formData.teamId}
                      onChange={handleChange}
                    >
                      <option value="">Select team</option>
                      {teams.map(team => (
                        <option key={team.id} value={team.id}>
                          {team.name}
                        </option>
                      ))}
                    </select>
                    {errors.teamId && <div className="invalid-feedback">{errors.teamId}</div>}
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Goals Scored</label>
                <input
                  type="number"
                  className={`form-control ${errors.goals ? 'is-invalid' : ''}`}
                  name="goals"
                  value={formData.goals}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                />
                {errors.goals && <div className="invalid-feedback">{errors.goals}</div>}
                <div className="form-text">Number of goals scored this season</div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                <i className="fas fa-times me-2"></i>Cancel
              </button>
              <button type="submit" className="btn btn-success">
                <i className={`fas ${editingPlayer ? 'fa-save' : 'fa-plus'} me-2`}></i>
                {editingPlayer ? 'Update Player' : 'Create Player'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PlayerForm;
