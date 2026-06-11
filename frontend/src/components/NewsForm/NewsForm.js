import React, { useState, useEffect } from 'react';

const NewsForm = ({ show, onClose, onSave, editingNews }) => {
  const [formData, setFormData] = useState({
    title: '',
    content: ''
  });

  const [errors, setErrors] = useState({});
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  // Reset form when editing news changes
  useEffect(() => {
    if (editingNews) {
      setFormData({
        title: editingNews.title,
        content: editingNews.content
      });
      // Set image preview if news has an image
      if (editingNews.imageUrl) {
        setImagePreview(editingNews.imageUrl);
      } else {
        setImagePreview(null);
      }
    } else {
      setFormData({
        title: '',
        content: ''
      });
      setImagePreview(null);
    }
    setImageFile(null);
    setErrors({});
  }, [editingNews]);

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
    
    if (!formData.title.trim()) {
      newErrors.title = 'News title is required';
    } else if (formData.title.trim().length < 5) {
      newErrors.title = 'News title must be at least 5 characters long';
    }
    
    if (!formData.content.trim()) {
      newErrors.content = 'News content is required';
    } else if (formData.content.trim().length < 20) {
      newErrors.content = 'News content must be at least 20 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const newsData = {
        ...formData,
        id: editingNews ? editingNews.id : Date.now(),
        title: formData.title.trim(),
        content: formData.content.trim(),
        date: editingNews ? editingNews.date : new Date().toISOString().split('T')[0],
        imageUrl: imagePreview
      };
      
      onSave(newsData);
      onClose();
    }
  };

  if (!show) return null;

  return (
    <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header bg-warning text-dark">
            <h5 className="modal-title">
              <i className={`fas ${editingNews ? 'fa-edit' : 'fa-plus'} me-2`}></i>
              {editingNews ? 'Edit News' : 'Add News Article'}
            </h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row">
                <div className="col-md-6">
                  <div className="mb-3">
                    <label className="form-label">News Image *</label>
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
                    <label className="form-label">Image Preview</label>
                    <div className="text-center border rounded py-3 bg-light" style={{ minHeight: '120px' }}>
                      {imagePreview ? (
                        <div className="position-relative">
                          <img 
                            src={imagePreview} 
                            alt="News image" 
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
                          <p className="mb-0">No image selected</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">News Title *</label>
                <input
                  type="text"
                  className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Enter news title"
                  maxLength="100"
                />
                {errors.title && <div className="invalid-feedback">{errors.title}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label">News Content *</label>
                <textarea
                  className={`form-control ${errors.content ? 'is-invalid' : ''}`}
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  placeholder="Enter news content..."
                  rows="6"
                  maxLength="1000"
                ></textarea>
                {errors.content && <div className="invalid-feedback">{errors.content}</div>}
                <div className="form-text">
                  {formData.content.length}/1000 characters
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                <i className="fas fa-times me-2"></i>Cancel
              </button>
              <button type="submit" className="btn btn-warning">
                <i className={`fas ${editingNews ? 'fa-save' : 'fa-plus'} me-2`}></i>
                {editingNews ? 'Update News' : 'Create News'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewsForm;
