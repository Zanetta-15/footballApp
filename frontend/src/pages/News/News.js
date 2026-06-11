import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { getImageUrl } from '../../utils/imageUtils';
import LoadingSpinner from '../../components/LoadingSpinner/LoadingSpinner';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadNews();
  }, []);

  const loadNews = async () => {
    try {
      setLoading(true);
      setError(null);
      const newsData = await api.news.getAll();
      setNews(newsData);
    } catch (err) {
      setError('Failed to load news. Please try again later.');
      console.error('Error loading news:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return <LoadingSpinner message="Loading news..." />;
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <i className="fas fa-exclamation-triangle me-2"></i>
          {error}
          <button className="btn btn-outline-danger ms-3" onClick={loadNews}>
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
            <i className="fas fa-newspaper me-2 text-warning"></i>
            Latest News
            <span className="badge bg-secondary ms-2">{news.length}</span>
          </h2>
        </div>
      </div>

      {news.length === 0 ? (
        <div className="text-center py-5">
          <i className="fas fa-newspaper fa-3x text-muted mb-3"></i>
          <h5 className="text-muted">No news articles found</h5>
          <p className="text-muted">News articles will appear here once they are added to the league.</p>
        </div>
      ) : (
        <div className="row">
          {news.map(newsItem => (
            <div key={newsItem.id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100 shadow-sm">
                {newsItem.imageUrl && (
                  <img 
                    src={getImageUrl(newsItem.imageUrl)} 
                    className="card-img-top" 
                    alt="News"
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                )}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{newsItem.title}</h5>
                  <p className="card-text text-muted flex-grow-1">
                    {newsItem.content.length > 150 
                      ? `${newsItem.content.substring(0, 150)}...` 
                      : newsItem.content
                    }
                  </p>
                  <div className="mt-auto">
                    <small className="text-muted">
                      <i className="fas fa-calendar me-1"></i>
                      {formatDate(newsItem.date)}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default News;