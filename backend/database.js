const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Database file path
const DB_PATH = path.join(__dirname, 'football_league.db');

// Create database connection
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database');
  }
});

// Initialize database with tables
const initializeDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Teams table
      db.run(`
        CREATE TABLE IF NOT EXISTS teams (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          shortName TEXT NOT NULL,
          founded INTEGER NOT NULL,
          stadium TEXT NOT NULL,
          manager TEXT NOT NULL,
          imageUrl TEXT,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `);

      // Players table
      db.run(`
        CREATE TABLE IF NOT EXISTS players (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          position TEXT NOT NULL,
          teamId INTEGER NOT NULL,
          goals INTEGER DEFAULT 0,
          imageUrl TEXT,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (teamId) REFERENCES teams (id) ON DELETE CASCADE
        )
      `);

      // Fixtures table
      db.run(`
        CREATE TABLE IF NOT EXISTS fixtures (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          homeTeamId INTEGER NOT NULL,
          awayTeamId INTEGER NOT NULL,
          date TEXT NOT NULL,
          time TEXT NOT NULL,
          venue TEXT NOT NULL,
          status TEXT DEFAULT 'scheduled',
          score TEXT,
          imageUrl TEXT,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (homeTeamId) REFERENCES teams (id) ON DELETE CASCADE,
          FOREIGN KEY (awayTeamId) REFERENCES teams (id) ON DELETE CASCADE
        )
      `);

      // News table
      db.run(`
        CREATE TABLE IF NOT EXISTS news (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          title TEXT NOT NULL,
          content TEXT NOT NULL,
          date TEXT NOT NULL,
          imageUrl TEXT,
          createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
          updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          console.error('Error creating tables:', err.message);
          reject(err);
        } else {
          console.log('Database tables created successfully');
          resolve();
        }
      });
    });
  });
};

// Insert sample data if tables are empty
const initializeEmptyDatabase = () => {
  return new Promise((resolve, reject) => {
    console.log('Database initialized with empty tables - no sample data');
    resolve();
  });
};

// Database utility functions
const dbUtils = {
  // Teams
  getAllTeams: () => {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM teams ORDER BY name", (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  getTeamById: (id) => {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM teams WHERE id = ?", [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  createTeam: (teamData) => {
    return new Promise((resolve, reject) => {
      const { name, shortName, founded, stadium, manager, imageUrl } = teamData;
      db.run(
        "INSERT INTO teams (name, shortName, founded, stadium, manager, imageUrl) VALUES (?, ?, ?, ?, ?, ?)",
        [name, shortName, founded, stadium, manager, imageUrl],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...teamData });
        }
      );
    });
  },

  updateTeam: (id, teamData) => {
    return new Promise((resolve, reject) => {
      const { name, shortName, founded, stadium, manager, imageUrl } = teamData;
      db.run(
        "UPDATE teams SET name = ?, shortName = ?, founded = ?, stadium = ?, manager = ?, imageUrl = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?",
        [name, shortName, founded, stadium, manager, imageUrl, id],
        function(err) {
          if (err) reject(err);
          else if (this.changes === 0) reject(new Error('Team not found'));
          else resolve({ id, ...teamData });
        }
      );
    });
  },

  deleteTeam: (id) => {
    return new Promise((resolve, reject) => {
      db.run("DELETE FROM teams WHERE id = ?", [id], function(err) {
        if (err) reject(err);
        else if (this.changes === 0) reject(new Error('Team not found'));
        else resolve(true);
      });
    });
  },

  // Players
  getAllPlayers: () => {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM players ORDER BY name", (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  getPlayerById: (id) => {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM players WHERE id = ?", [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  createPlayer: (playerData) => {
    return new Promise((resolve, reject) => {
      const { name, position, teamId, goals, imageUrl } = playerData;
      db.run(
        "INSERT INTO players (name, position, teamId, goals, imageUrl) VALUES (?, ?, ?, ?, ?)",
        [name, position, teamId, goals, imageUrl],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...playerData });
        }
      );
    });
  },

  updatePlayer: (id, playerData) => {
    return new Promise((resolve, reject) => {
      const { name, position, teamId, goals, imageUrl } = playerData;
      db.run(
        "UPDATE players SET name = ?, position = ?, teamId = ?, goals = ?, imageUrl = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?",
        [name, position, teamId, goals, imageUrl, id],
        function(err) {
          if (err) reject(err);
          else if (this.changes === 0) reject(new Error('Player not found'));
          else resolve({ id, ...playerData });
        }
      );
    });
  },

  deletePlayer: (id) => {
    return new Promise((resolve, reject) => {
      db.run("DELETE FROM players WHERE id = ?", [id], function(err) {
        if (err) reject(err);
        else if (this.changes === 0) reject(new Error('Player not found'));
        else resolve(true);
      });
    });
  },

  getPlayersByTeam: (teamId) => {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM players WHERE teamId = ? ORDER BY name", [teamId], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  // Fixtures
  getAllFixtures: () => {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM fixtures ORDER BY date, time", (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  getFixtureById: (id) => {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM fixtures WHERE id = ?", [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  createFixture: (fixtureData) => {
    return new Promise((resolve, reject) => {
      const { homeTeamId, awayTeamId, date, time, venue, status, score, imageUrl } = fixtureData;
      db.run(
        "INSERT INTO fixtures (homeTeamId, awayTeamId, date, time, venue, status, score, imageUrl) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [homeTeamId, awayTeamId, date, time, venue, status, score, imageUrl],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...fixtureData });
        }
      );
    });
  },

  updateFixture: (id, fixtureData) => {
    return new Promise((resolve, reject) => {
      const { homeTeamId, awayTeamId, date, time, venue, status, score, imageUrl } = fixtureData;
      db.run(
        "UPDATE fixtures SET homeTeamId = ?, awayTeamId = ?, date = ?, time = ?, venue = ?, status = ?, score = ?, imageUrl = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?",
        [homeTeamId, awayTeamId, date, time, venue, status, score, imageUrl, id],
        function(err) {
          if (err) reject(err);
          else if (this.changes === 0) reject(new Error('Fixture not found'));
          else resolve({ id, ...fixtureData });
        }
      );
    });
  },

  deleteFixture: (id) => {
    return new Promise((resolve, reject) => {
      db.run("DELETE FROM fixtures WHERE id = ?", [id], function(err) {
        if (err) reject(err);
        else if (this.changes === 0) reject(new Error('Fixture not found'));
        else resolve(true);
      });
    });
  },

  getFixturesByTeam: (teamId) => {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM fixtures WHERE homeTeamId = ? OR awayTeamId = ? ORDER BY date, time", [teamId, teamId], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  // News
  getAllNews: () => {
    return new Promise((resolve, reject) => {
      db.all("SELECT * FROM news ORDER BY date DESC", (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },

  getNewsById: (id) => {
    return new Promise((resolve, reject) => {
      db.get("SELECT * FROM news WHERE id = ?", [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  },

  createNews: (newsData) => {
    return new Promise((resolve, reject) => {
      const { title, content, date, imageUrl } = newsData;
      db.run(
        "INSERT INTO news (title, content, date, imageUrl) VALUES (?, ?, ?, ?)",
        [title, content, date, imageUrl],
        function(err) {
          if (err) reject(err);
          else resolve({ id: this.lastID, ...newsData });
        }
      );
    });
  },

  updateNews: (id, newsData) => {
    return new Promise((resolve, reject) => {
      const { title, content, date, imageUrl } = newsData;
      db.run(
        "UPDATE news SET title = ?, content = ?, date = ?, imageUrl = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?",
        [title, content, date, imageUrl, id],
        function(err) {
          if (err) reject(err);
          else if (this.changes === 0) reject(new Error('News not found'));
          else resolve({ id, ...newsData });
        }
      );
    });
  },

  deleteNews: (id) => {
    return new Promise((resolve, reject) => {
      db.run("DELETE FROM news WHERE id = ?", [id], function(err) {
        if (err) reject(err);
        else if (this.changes === 0) reject(new Error('News not found'));
        else resolve(true);
      });
    });
  }
};

// Initialize database on startup
const init = async () => {
  try {
    await initializeDatabase();
    await initializeEmptyDatabase();
    console.log('Database initialization completed');
  } catch (error) {
    console.error('Database initialization failed:', error);
  }
};

module.exports = {
  db,
  dbUtils,
  init
};
