import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import NewsForm from '../../components/NewsForm/NewsForm';

const AdminNews = () => {
  const [newsList, setNewsList] = useState([]);
  const [filteredNews, setFilteredNews] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingNews, setEditingNews] = useState(null);
  const [notification, setNotification] = useState({ show: false, message: '', type: '' });
  const [loading, setLoading] = useState(true);

  // Load news from API
  useEffect(() => {
    loadNews();
  }, []);

  // Filter news based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredNews(newsList);
    } else {
      const filtered = newsList.filter(news =>
        news.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        news.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
        news.date.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredNews(filtered);
    }
  }, [newsList, searchTerm]);

  const loadNews = async () => {
    try {
      setLoading(true);
      const news = await api.news.getAll();
      setNewsList(news);
    } catch (error) {
      showNotification(`Error loading news: ${error.message}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: '', type: '' }), 3000);
  };

  const handleAddNews = () => {
    setEditingNews(null);
    setShowModal(true);
  };

  const handleEditNews = (news) => {
    setEditingNews(news);
    setShowModal(true);
  };

  const handleDeleteNews = async (newsId) => {
    const newsToDelete = newsList.find(news => news.id === newsId);
    if (window.confirm(`Are you sure you want to delete "${newsToDelete.title}"? This action cannot be undone.`)) {
      try {
        await api.news.delete(newsId);
        setNewsList(prev => prev.filter(news => news.id !== newsId));
        showNotification(`News "${newsToDelete.title}" has been deleted successfully.`, 'success');
      } catch (error) {
        showNotification(`Error deleting news: ${error.message}`, 'error');
      }
    }
  };

  const handleSaveNews = async (newsData) => {
    try {
      if (editingNews) {
        // Update existing news
        const updatedNews = await api.news.update(editingNews.id, newsData);
        setNewsList(prev => prev.map(news => 
          news.id === updatedNews.id ? updatedNews : news
        ));
        showNotification(`News "${updatedNews.title}" has been updated successfully.`, 'success');
      } else {
        // Add new news
        const newNews = await api.news.create(newsData);
        setNewsList(prev => [...prev, newNews]);
        showNotification(`News "${newNews.title}" has been created successfully.`, 'success');
      }
    } catch (error) {
      showNotification(`Error saving news: ${error.message}`, 'error');
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingNews(null);
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading news...</p>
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
          <i className="fas fa-newspaper me-2"></i>
          Manage News
          <span className="badge bg-secondary ms-2">{newsList.length}</span>
        </h2>
        <button className="btn btn-warning" onClick={handleAddNews}>
          <i className="fas fa-plus me-2"></i>Add News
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
              placeholder="Search news by title, content, or date..."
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
            Showing {filteredNews.length} of {newsList.length} news articles
          </small>
        </div>
      </div>

      {filteredNews.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-newspaper fa-3x text-muted mb-3"></i>
          <h5 className="text-muted">
            {searchTerm ? 'No news articles match your search' : 'No news articles found'}
          </h5>
          <p className="text-muted">
            {searchTerm ? 'Try adjusting your search terms.' : 'Click "Add News" to create your first news article.'}
          </p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped table-hover">
            <thead className="table-dark">
              <tr>
                <th>Image</th>
                <th>Title</th>
                <th>Date</th>
                <th>Content Preview</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredNews.map(newsItem => (
                <tr key={newsItem.id}>
                  <td>
                    {newsItem.imageUrl ? (
                      <img 
                        src={`http://localhost:5001${newsItem.imageUrl}`} 
                        alt="News image" 
                        className="img-fluid rounded"
                        style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                      />
                    ) : (
                      <span className="text-muted">
                        <i className="fas fa-image"></i>
                      </span>
                    )}
                  </td>
                  <td className="fw-bold">{newsItem.title}</td>
                  <td>
                    <span className="badge bg-secondary">{newsItem.date}</span>
                  </td>
                  <td>
                    <small className="text-muted">
                      {newsItem.content.length > 50 
                        ? `${newsItem.content.substring(0, 50)}...` 
                        : newsItem.content
                      }
                    </small>
                  </td>
                  <td>
                    <div className="btn-group" role="group">
                      <button 
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => handleEditNews(newsItem)}
                        title="Edit news"
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                      <button 
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDeleteNews(newsItem.id)}
                        title="Delete news"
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

      <NewsForm
        show={showModal}
        onClose={handleCloseModal}
        onSave={handleSaveNews}
        editingNews={editingNews}
      />
    </div>
  );
};

export default AdminNews;