const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const { dbUtils, init } = require('./database');

const app = express();
const PORT = process.env.PORT || 5001;
const DB_PATH = process.env.DB_PATH || './football_league.db';
const UPLOAD_PATH = process.env.UPLOAD_PATH || './uploads';

// Security middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000, // Limit each IP to 1000 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

// CORS configuration
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  optionsSuccessStatus: 200
}));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use('/uploads', express.static('uploads'));

// Create uploads directory if it doesn't exist
if (!fs.existsSync(UPLOAD_PATH)) {
  fs.mkdirSync(UPLOAD_PATH, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, UPLOAD_PATH);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: function (req, file, cb) {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Database is now handled by database.js module

// Routes

// Teams API
app.get('/api/teams', async (req, res) => {
  try {
    const teams = await dbUtils.getAllTeams();
    res.json(teams);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/teams/:id', async (req, res) => {
  try {
    const team = await dbUtils.getTeamById(req.params.id);
    if (!team) {
      return res.status(404).json({ error: 'Team not found' });
    }
    res.json(team);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/teams', upload.single('image'), async (req, res) => {
  try {
    const teamData = {
      name: req.body.name,
      shortName: req.body.shortName,
      founded: parseInt(req.body.founded),
      stadium: req.body.stadium,
      manager: req.body.manager,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null
    };
    
    const newTeam = await dbUtils.createTeam(teamData);
    res.status(201).json(newTeam);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/teams/:id', upload.single('image'), async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    // Get existing team data to preserve image if no new image is uploaded
    const existingTeam = await dbUtils.getTeamById(id);
    if (!existingTeam) {
      return res.status(404).json({ error: 'Team not found' });
    }
    
    const teamData = {
      name: req.body.name,
      shortName: req.body.shortName,
      founded: parseInt(req.body.founded),
      stadium: req.body.stadium,
      manager: req.body.manager
    };
    
    if (req.file) {
      // New image uploaded
      teamData.imageUrl = `/uploads/${req.file.filename}`;
    } else {
      // No new image, preserve existing image
      teamData.imageUrl = existingTeam.imageUrl;
    }
    
    const updatedTeam = await dbUtils.updateTeam(id, teamData);
    res.json(updatedTeam);
  } catch (error) {
    if (error.message === 'Team not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

app.delete('/api/teams/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await dbUtils.deleteTeam(id);
    res.status(204).send();
  } catch (error) {
    if (error.message === 'Team not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Players API
app.get('/api/players', async (req, res) => {
  try {
    const players = await dbUtils.getAllPlayers();
    res.json(players);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/players/team/:teamId', async (req, res) => {
  try {
    const players = await dbUtils.getPlayersByTeam(req.params.teamId);
    res.json(players);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/players', upload.single('image'), async (req, res) => {
  try {
    const playerData = {
      name: req.body.name,
      position: req.body.position,
      teamId: parseInt(req.body.teamId),
      goals: parseInt(req.body.goals),
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null
    };
    
    const newPlayer = await dbUtils.createPlayer(playerData);
    res.status(201).json(newPlayer);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/players/:id', upload.single('image'), async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    // Get existing player data to preserve image if no new image is uploaded
    const existingPlayer = await dbUtils.getPlayerById(id);
    if (!existingPlayer) {
      return res.status(404).json({ error: 'Player not found' });
    }
    
    const playerData = {
      name: req.body.name,
      position: req.body.position,
      teamId: parseInt(req.body.teamId),
      goals: parseInt(req.body.goals)
    };
    
    if (req.file) {
      // New image uploaded
      playerData.imageUrl = `/uploads/${req.file.filename}`;
    } else {
      // No new image, preserve existing image
      playerData.imageUrl = existingPlayer.imageUrl;
    }
    
    const updatedPlayer = await dbUtils.updatePlayer(id, playerData);
    res.json(updatedPlayer);
  } catch (error) {
    if (error.message === 'Player not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

app.delete('/api/players/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await dbUtils.deletePlayer(id);
    res.status(204).send();
  } catch (error) {
    if (error.message === 'Player not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Fixtures API
app.get('/api/fixtures', async (req, res) => {
  try {
    const fixtures = await dbUtils.getAllFixtures();
    res.json(fixtures);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/fixtures/team/:teamId', async (req, res) => {
  try {
    const fixtures = await dbUtils.getFixturesByTeam(req.params.teamId);
    res.json(fixtures);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/fixtures', upload.single('image'), async (req, res) => {
  try {
    const fixtureData = {
      homeTeamId: parseInt(req.body.homeTeamId),
      awayTeamId: parseInt(req.body.awayTeamId),
      date: req.body.date,
      time: req.body.time,
      venue: req.body.venue,
      status: req.body.status,
      score: req.body.score || null,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null
    };
    
    const newFixture = await dbUtils.createFixture(fixtureData);
    res.status(201).json(newFixture);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/fixtures/:id', upload.single('image'), async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    // Get existing fixture data to preserve image if no new image is uploaded
    const existingFixture = await dbUtils.getFixtureById(id);
    if (!existingFixture) {
      return res.status(404).json({ error: 'Fixture not found' });
    }
    
    const fixtureData = {
      homeTeamId: parseInt(req.body.homeTeamId),
      awayTeamId: parseInt(req.body.awayTeamId),
      date: req.body.date,
      time: req.body.time,
      venue: req.body.venue,
      status: req.body.status,
      score: req.body.score || null
    };
    
    if (req.file) {
      // New image uploaded
      fixtureData.imageUrl = `/uploads/${req.file.filename}`;
    } else {
      // No new image, preserve existing image
      fixtureData.imageUrl = existingFixture.imageUrl;
    }
    
    const updatedFixture = await dbUtils.updateFixture(id, fixtureData);
    res.json(updatedFixture);
  } catch (error) {
    if (error.message === 'Fixture not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

app.delete('/api/fixtures/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await dbUtils.deleteFixture(id);
    res.status(204).send();
  } catch (error) {
    if (error.message === 'Fixture not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// News API
app.get('/api/news', async (req, res) => {
  try {
    const news = await dbUtils.getAllNews();
    res.json(news);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/news', upload.single('image'), async (req, res) => {
  try {
    const newsData = {
      title: req.body.title,
      content: req.body.content,
      date: new Date().toISOString().split('T')[0],
      imageUrl: req.file ? `/uploads/${req.file.filename}` : null
    };
    
    const newNews = await dbUtils.createNews(newsData);
    res.status(201).json(newNews);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/news/:id', upload.single('image'), async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    
    // Get existing news data to preserve image if no new image is uploaded
    const existingNews = await dbUtils.getNewsById(id);
    if (!existingNews) {
      return res.status(404).json({ error: 'News not found' });
    }
    
    const newsData = {
      title: req.body.title,
      content: req.body.content,
      date: req.body.date
    };
    
    if (req.file) {
      // New image uploaded
      newsData.imageUrl = `/uploads/${req.file.filename}`;
    } else {
      // No new image, preserve existing image
      newsData.imageUrl = existingNews.imageUrl;
    }
    
    const updatedNews = await dbUtils.updateNews(id, newsData);
    res.json(updatedNews);
  } catch (error) {
    if (error.message === 'News not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(400).json({ error: error.message });
    }
  }
});

app.delete('/api/news/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await dbUtils.deleteNews(id);
    res.status(204).send();
  } catch (error) {
    if (error.message === 'News not found') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Football League API is running' });
});

// Initialize database and start server
const startServer = async () => {
  try {
    await init();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`API available at http://localhost:${PORT}/api`);
      console.log('Database initialized with persistent storage');
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
