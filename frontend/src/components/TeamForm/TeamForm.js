import React, { useState, useEffect } from 'react';
import { getImageUrl } from '../../utils/imageUtils';

const TeamForm = ({ show, onClose, onSave, editingTeam, existingTeams = [] }) => {
  const [formData, setFormData] = useState({
    name: '',
    shortName: '',
    manager: ''
  });

  const [errors, setErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Reset form when editing team changes
  useEffect(() => {
    if (editingTeam) {
      setFormData({
        name: editingTeam.name,
        shortName: editingTeam.shortName,
        manager: editingTeam.manager
      });
      // Set image preview if team has an image
      if (editingTeam.imageUrl) {
        setImagePreview(getImageUrl(editingTeam.imageUrl));
      } else {
        setImagePreview(null);
      }
    } else {
      setFormData({
        name: '',
        shortName: '',
        manager: ''
      });
      setImagePreview(null);
    }
    setImageFile(null);
    setErrors({});
  }, [editingTeam]);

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
    
    // Required field validation
    if (!formData.name.trim()) {
      newErrors.name = 'Team name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Team name must be at least 2 characters long';
    }
    
    if (!formData.shortName.trim()) {
      newErrors.shortName = 'Short name is required';
    } else if (formData.shortName.trim().length < 2 || formData.shortName.trim().length > 4) {
      newErrors.shortName = 'Short name must be between 2 and 4 characters';
    }
    
    if (!formData.manager.trim()) {
      newErrors.manager = 'Manager name is required';
    }

    // Duplicate name validation (only for new teams or when name changes)
    if (!editingTeam || (editingTeam && editingTeam.name !== formData.name.trim())) {
      const existingTeam = existingTeams.find(team => 
        team.name.toLowerCase() === formData.name.trim().toLowerCase()
      );
      if (existingTeam) {
        newErrors.name = 'A team with this name already exists';
      }
    }

    // Duplicate short name validation
    if (!editingTeam || (editingTeam && editingTeam.shortName !== formData.shortName.trim())) {
      const existingTeam = existingTeams.find(team => 
        team.shortName.toLowerCase() === formData.shortName.trim().toLowerCase()
      );
      if (existingTeam) {
        newErrors.shortName = 'A team with this short name already exists';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const teamData = {
        ...formData,
        name: formData.name.trim(),
        shortName: formData.shortName.trim().toUpperCase(),
        manager: formData.manager.trim()
      };

      // Add image file if selected
      if (imageFile) {
        teamData.image = imageFile;
      }
      
      onSave(teamData);
      onClose();
    }
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">
              <i className={`fas ${editingTeam ? 'fa-edit' : 'fa-plus'} me-2`}></i>
              {editingTeam ? 'Edit Team' : 'Add New Team'}
            </h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Team Logo *</label>
                    <input
                      type="file"
                      className={`form-control ${errors.image ? 'is-invalid' : ''}`}
                      accept="image/*"
                      onChange={handleImageChange}
                      required={!imagePreview}
                    />
                    {errors.image && <div className="invalid-feedback">{errors.image}</div>}
                    <div className="form-text">Max size: 5MB. Supported formats: JPG, PNG, GIF</div>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Logo Preview</label>
                    <div className="text-center border rounded py-3 bg-light" style={{ minHeight: '120px' }}>
                      {imagePreview ? (
                        <div className="position-relative">
                          <img 
                            src={imagePreview} 
                            alt="Team logo" 
                            className="img-fluid" 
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
                          <p className="mb-0">No image selected</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Team Name *</label>
                    <input
                      type="text"
                      className={`form-control ${errors.name ? 'is-invalid' : ''}`}
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter team name"
                      maxLength="50"
                    />
                    {errors.name && <div className="invalid-feedback">{errors.name}</div>}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">Short Name *</label>
                    <input
                      type="text"
                      className={`form-control ${errors.shortName ? 'is-invalid' : ''}`}
                      name="shortName"
                      value={formData.shortName}
                      onChange={handleChange}
                      placeholder="e.g., BLS"
                      maxLength="4"
                    />
                    {errors.shortName && <div className="invalid-feedback">{errors.shortName}</div>}
                    <div className="form-text">2-4 characters, will be displayed in uppercase</div>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Manager *</label>
                <input
                  type="text"
                  className={`form-control ${errors.manager ? 'is-invalid' : ''}`}
                  name="manager"
                  value={formData.manager}
                  onChange={handleChange}
                  placeholder="Enter manager name"
                  maxLength="50"
                />
                {errors.manager && <div className="invalid-feedback">{errors.manager}</div>}
              </div>
            </div>
            
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                <i className="fas fa-times me-2"></i>Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <i className={`fas ${editingTeam ? 'fa-save' : 'fa-plus'} me-2`}></i>
                {editingTeam ? 'Update Team' : 'Create Team'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default TeamForm;