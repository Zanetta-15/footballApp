// Storage utility for data persistence using localStorage

const STORAGE_KEYS = {
  TEAMS: 'football_league_teams',
  PLAYERS: 'football_league_players',
  FIXTURES: 'football_league_fixtures',
  NEWS: 'football_league_news'
};

// Helper functions for localStorage
export const storage = {
  // Save data to localStorage
  save: (key, data) => {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  },

  // Load data from localStorage
  load: (key, defaultValue = []) => {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return defaultValue;
    }
  },

  // Remove data from localStorage
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  },

  // Clear all app data
  clearAll: () => {
    try {
      Object.values(STORAGE_KEYS).forEach(key => localStorage.removeItem(key));
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
};

// Data management functions
export const dataManager = {
  // Teams
  saveTeams: (teams) => storage.save(STORAGE_KEYS.TEAMS, teams),
  loadTeams: () => storage.load(STORAGE_KEYS.TEAMS),
  
  // Players
  savePlayers: (players) => storage.save(STORAGE_KEYS.PLAYERS, players),
  loadPlayers: () => storage.load(STORAGE_KEYS.PLAYERS),
  
  // Fixtures
  saveFixtures: (fixtures) => storage.save(STORAGE_KEYS.FIXTURES, fixtures),
  loadFixtures: () => storage.load(STORAGE_KEYS.FIXTURES),
  
  // News
  saveNews: (news) => storage.save(STORAGE_KEYS.NEWS, news),
  loadNews: () => storage.load(STORAGE_KEYS.NEWS),

  // Initialize with sample data if no data exists
  initializeData: () => {
    const { getSampleData } = require('./sampleData');
    const sampleData = getSampleData();
    
    // Only initialize if no data exists
    if (storage.load(STORAGE_KEYS.TEAMS).length === 0) {
      storage.save(STORAGE_KEYS.TEAMS, sampleData.teams);
    }
    if (storage.load(STORAGE_KEYS.PLAYERS).length === 0) {
      storage.save(STORAGE_KEYS.PLAYERS, sampleData.players);
    }
    if (storage.load(STORAGE_KEYS.FIXTURES).length === 0) {
      storage.save(STORAGE_KEYS.FIXTURES, sampleData.fixtures);
    }
    if (storage.load(STORAGE_KEYS.NEWS).length === 0) {
      storage.save(STORAGE_KEYS.NEWS, sampleData.news);
    }
  },

  // Get all data
  getAllData: () => ({
    teams: storage.load(STORAGE_KEYS.TEAMS),
    players: storage.load(STORAGE_KEYS.PLAYERS),
    fixtures: storage.load(STORAGE_KEYS.FIXTURES),
    news: storage.load(STORAGE_KEYS.NEWS)
  }),

  // Reset to sample data
  resetToSample: () => {
    const { getSampleData } = require('./sampleData');
    const sampleData = getSampleData();
    
    storage.save(STORAGE_KEYS.TEAMS, sampleData.teams);
    storage.save(STORAGE_KEYS.PLAYERS, sampleData.players);
    storage.save(STORAGE_KEYS.FIXTURES, sampleData.fixtures);
    storage.save(STORAGE_KEYS.NEWS, sampleData.news);
  }
};

export default dataManager;
