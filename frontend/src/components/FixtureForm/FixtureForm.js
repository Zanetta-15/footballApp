import React, { useState, useEffect } from 'react';

const FixtureForm = ({ show, onClose, onSave, editingFixture, teams = [] }) => {
  const [formData, setFormData] = useState({
    homeTeamId: '',
    awayTeamId: '',
    date: '',
    time: '',
    venue: '',
    status: 'scheduled',
    score: ''
  });

  const [errors, setErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const statusOptions = [
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'in-progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  // Reset form when editing fixture changes
  useEffect(() => {
    if (editingFixture) {
      setFormData({
        homeTeamId: editingFixture.homeTeamId.toString(),
        awayTeamId: editingFixture.awayTeamId.toString(),
        date: editingFixture.date,
        time: editingFixture.time,
        venue: editingFixture.venue || '',
        status: editingFixture.status,
        score: editingFixture.score || ''
      });
      // Set image preview if fixture has an image
      if (editingFixture.imageUrl) {
        setImagePreview(editingFixture.imageUrl);
      } else {
        setImagePreview(null);
      }
    } else {
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        homeTeamId: '',
        awayTeamId: '',
        date: today,
        time: '15:00',
        venue: '',
        status: 'scheduled',
        score: ''
      });
      setImagePreview(null);
    }
    setImageFile(null);
    setErrors({});
  }, [editingFixture]);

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
    
    if (!formData.homeTeamId) {
      newErrors.homeTeamId = 'Home team is required';
    }
    
    if (!formData.awayTeamId) {
      newErrors.awayTeamId = 'Away team is required';
    }
    
    if (formData.homeTeamId && formData.awayTeamId && formData.homeTeamId === formData.awayTeamId) {
      newErrors.awayTeamId = 'Home and away teams cannot be the same';
    }
    
    if (!formData.date) {
      newErrors.date = 'Date is required';
    }
    
    if (!formData.time) {
      newErrors.time = 'Time is required';
    }
    
    if (!formData.venue.trim()) {
      newErrors.venue = 'Venue is required';
    }

    // Score validation for completed matches
    if (formData.status === 'completed' && !formData.score.trim()) {
      newErrors.score = 'Score is required for completed matches';
    } else if (formData.score.trim() && !/^\d+-\d+$/.test(formData.score.trim())) {
      newErrors.score = 'Score must be in format: home-away (e.g., 2-1)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const fixtureData = {
        ...formData,
        homeTeamId: parseInt(formData.homeTeamId),
        awayTeamId: parseInt(formData.awayTeamId),
        venue: formData.venue.trim(),
        score: formData.status === 'completed' ? formData.score.trim() : null
      };
      
      // Add image file if selected
      if (imageFile) {
        fixtureData.image = imageFile;
      }
      
      onSave(fixtureData);
      onClose();
    }
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header bg-info text-white">
            <h5 className="modal-title">
              <i className={`fas ${editingFixture ? 'fa-edit' : 'fa-plus'} me-2`}></i>
              {editingFixture ? 'Edit Fixture' : 'Add New Fixture'}
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Match Photo</label>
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
                            alt="Match photo" 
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
                          <i className="fas fa-image fa-3x mb-2"></i>
                          <p className="mb-0">No photo selected</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Home Team *</label>
                    <select
                      className={`form-select ${errors.homeTeamId ? 'is-invalid' : ''}`}
                      name="homeTeamId"
                      value={formData.homeTeamId}
                      onChange={handleChange}
                    >
                      <option value="">Select home team</option>
                      {teams.map(team => (
                        <option key={team.id} value={team.id}>
                          {team.imageUrl ? (
                            <img src={team.imageUrl} alt={team.name} style={{ width: '20px', height: '20px' }} />
                          ) : (
                            team.logo || '🏆'
                          )} {team.name}
                        </option>
                      ))}
                    </select>
                    {errors.homeTeamId && <div className="invalid-feedback">{errors.homeTeamId}</div>}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Away Team *</label>
                    <select
                      className={`form-select ${errors.awayTeamId ? 'is-invalid' : ''}`}
                      name="awayTeamId"
                      value={formData.awayTeamId}
                      onChange={handleChange}
                    >
                      <option value="">Select away team</option>
                      {teams.map(team => (
                        <option key={team.id} value={team.id}>
                          {team.imageUrl ? (
                            <img src={team.imageUrl} alt={team.name} style={{ width: '20px', height: '20px' }} />
                          ) : (
                            team.logo || '🏆'
                          )} {team.name}
                        </option>
                      ))}
                    </select>
                    {errors.awayTeamId && <div className="invalid-feedback">{errors.awayTeamId}</div>}
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-4">
                  <div className="mb-3">
                    <label className="form-label">Date *</label>
                    <input
                      type="date"
                      className={`form-control ${errors.date ? 'is-invalid' : ''}`}
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                    />
                    {errors.date && <div className="invalid-feedback">{errors.date}</div>}
                  </div>
                </div>
                
                <div className="col-md-4">
                  <div className="mb-3">
                    <label className="form-label">Time *</label>
                    <input
                      type="time"
                      className={`form-control ${errors.time ? 'is-invalid' : ''}`}
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                    />
                    {errors.time && <div className="invalid-feedback">{errors.time}</div>}
                  </div>
                </div>
                
                <div className="col-md-4">
                  <div className="mb-3">
                    <label className="form-label">Status</label>
                    <select
                      className="form-select"
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                    >
                      {statusOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-12">
                  <div className="mb-3">
                    <label className="form-label">Venue *</label>
                    <input
                      type="text"
                      className={`form-control ${errors.venue ? 'is-invalid' : ''}`}
                      name="venue"
                      value={formData.venue}
                      onChange={handleChange}
                      placeholder="Enter match venue"
                    />
                    {errors.venue && <div className="invalid-feedback">{errors.venue}</div>}
                  </div>
                </div>
              </div>


              {formData.status === 'completed' && (
                <div className="mb-3">
                  <label className="form-label">Score *</label>
                  <input
                    type="text"
                    className={`form-control ${errors.score ? 'is-invalid' : ''}`}
                    name="score"
                    value={formData.score}
                    onChange={handleChange}
                    placeholder="e.g., 2-1"
                    maxLength="10"
                  />
                  {errors.score && <div className="invalid-feedback">{errors.score}</div>}
                  <div className="form-text">Format: home score - away score (e.g., 2-1)</div>
                </div>
              )}
            </div>
            
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                <i className="fas fa-times me-2"></i>Cancel
              </button>
              <button type="submit" className="btn btn-info">
                <i className={`fas ${editingFixture ? 'fa-save' : 'fa-plus'} me-2`}></i>
                {editingFixture ? 'Update Fixture' : 'Create Fixture'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FixtureForm;
