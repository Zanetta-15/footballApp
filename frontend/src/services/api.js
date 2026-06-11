const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Helper function to create FormData for file uploads
const createFormData = (data) => {
  const formData = new FormData();
  
  Object.keys(data).forEach(key => {
    if (data[key] !== null && data[key] !== undefined) {
      if (key === 'image' && data[key] instanceof File) {
        formData.append('image', data[key]);
      } else if (key !== 'image') {
        formData.append(key, data[key]);
      }
    }
  });
  
  return formData;
};

// API service object
export const api = {
  // Teams API
  teams: {
    getAll: async () => {
      const response = await fetch(`${API_BASE_URL}/teams`);
      return handleResponse(response);
    },
    
    getById: async (id) => {
      const response = await fetch(`${API_BASE_URL}/teams/${id}`);
      return handleResponse(response);
    },
    
    create: async (teamData) => {
      const formData = createFormData(teamData);
      const response = await fetch(`${API_BASE_URL}/teams`, {
        method: 'POST',
        body: formData
      });
      return handleResponse(response);
    },
    
    update: async (id, teamData) => {
      const formData = createFormData(teamData);
      const response = await fetch(`${API_BASE_URL}/teams/${id}`, {
        method: 'PUT',
        body: formData
      });
      return handleResponse(response);
    },
    
    delete: async (id) => {
      const response = await fetch(`${API_BASE_URL}/teams/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Network error' }));
        throw new Error(error.error || `HTTP error! status: ${response.status}`);
      }
      return true;
    }
  },

  // Players API
  players: {
    getAll: async () => {
      const response = await fetch(`${API_BASE_URL}/players`);
      return handleResponse(response);
    },
    
    getByTeam: async (teamId) => {
      const response = await fetch(`${API_BASE_URL}/players/team/${teamId}`);
      return handleResponse(response);
    },
    
    create: async (playerData) => {
      const formData = createFormData(playerData);
      const response = await fetch(`${API_BASE_URL}/players`, {
        method: 'POST',
        body: formData
      });
      return handleResponse(response);
    },
    
    update: async (id, playerData) => {
      const formData = createFormData(playerData);
      const response = await fetch(`${API_BASE_URL}/players/${id}`, {
        method: 'PUT',
        body: formData
      });
      return handleResponse(response);
    },
    
    delete: async (id) => {
      const response = await fetch(`${API_BASE_URL}/players/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Network error' }));
        throw new Error(error.error || `HTTP error! status: ${response.status}`);
      }
      return true;
    }
  },

  // Fixtures API
  fixtures: {
    getAll: async () => {
      const response = await fetch(`${API_BASE_URL}/fixtures`);
      return handleResponse(response);
    },
    
    getByTeam: async (teamId) => {
      const response = await fetch(`${API_BASE_URL}/fixtures/team/${teamId}`);
      return handleResponse(response);
    },
    
    create: async (fixtureData) => {
      const formData = createFormData(fixtureData);
      const response = await fetch(`${API_BASE_URL}/fixtures`, {
        method: 'POST',
        body: formData
      });
      return handleResponse(response);
    },
    
    update: async (id, fixtureData) => {
      const formData = createFormData(fixtureData);
      const response = await fetch(`${API_BASE_URL}/fixtures/${id}`, {
        method: 'PUT',
        body: formData
      });
      return handleResponse(response);
    },
    
    delete: async (id) => {
      const response = await fetch(`${API_BASE_URL}/fixtures/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Network error' }));
        throw new Error(error.error || `HTTP error! status: ${response.status}`);
      }
      return true;
    }
  },

  // News API
  news: {
    getAll: async () => {
      const response = await fetch(`${API_BASE_URL}/news`);
      return handleResponse(response);
    },
    
    create: async (newsData) => {
      const formData = createFormData(newsData);
      const response = await fetch(`${API_BASE_URL}/news`, {
        method: 'POST',
        body: formData
      });
      return handleResponse(response);
    },
    
    update: async (id, newsData) => {
      const formData = createFormData(newsData);
      const response = await fetch(`${API_BASE_URL}/news/${id}`, {
        method: 'PUT',
        body: formData
      });
      return handleResponse(response);
    },
    
    delete: async (id) => {
      const response = await fetch(`${API_BASE_URL}/news/${id}`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({ error: 'Network error' }));
        throw new Error(error.error || `HTTP error! status: ${response.status}`);
      }
      return true;
    }
  },

  // Health check
  health: async () => {
    const response = await fetch(`${API_BASE_URL}/health`);
    return handleResponse(response);
  }
};

export default api;
