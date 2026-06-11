# Football League App

A full-stack football league management application with React frontend and Express.js backend.

## Features

- **Team Management**: Add, edit, delete teams with logo uploads
- **Player Management**: Manage player rosters with photos
- **Fixture Management**: Schedule and track matches
- **News Management**: Create and publish league news
- **Admin Panel**: Secure admin interface for data management
- **Image Upload**: Support for team logos, player photos, and news images

## Tech Stack

### Frontend
- React 19.1.1
- Bootstrap 5.3.7
- FontAwesome icons
- Context API for state management

### Backend
- Node.js
- Express.js
- Multer for file uploads
- CORS enabled

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Verify the server is running:**
   - Server will start on `http://localhost:5000`
   - API will be available at `http://localhost:5000/api`
   - Health check: `http://localhost:5000/api/health`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   - Frontend will be available at `http://localhost:3000`

## API Endpoints

### Teams
- `GET /api/teams` - Get all teams
- `POST /api/teams` - Create new team
- `PUT /api/teams/:id` - Update team
- `DELETE /api/teams/:id` - Delete team

### Players
- `GET /api/players` - Get all players
- `POST /api/players` - Create new player
- `PUT /api/players/:id` - Update player
- `DELETE /api/players/:id` - Delete player

### Fixtures
- `GET /api/fixtures` - Get all fixtures
- `POST /api/fixtures` - Create new fixture
- `PUT /api/fixtures/:id` - Update fixture
- `DELETE /api/fixtures/:id` - Delete fixture

### News
- `GET /api/news` - Get all news
- `POST /api/news` - Create new news article
- `PUT /api/news/:id` - Update news article
- `DELETE /api/news/:id` - Delete news article

## Admin Access

- **Username**: `acitysportsadmin`
- **Password**: `@c1tysports`

## File Upload

- **Supported formats**: JPG, PNG, GIF
- **Maximum file size**: 5MB
- **Upload directory**: `backend/uploads/`

## Project Structure

```
football-league-app/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── TeamForm/
│   │   │   ├── PlayerForm/
│   │   │   ├── FixtureForm/
│   │   │   └── NewsForm/
│   │   ├── pages/
│   │   │   ├── Admin/
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── api.js
│   │   └── utils/
│   └── package.json
├── backend/
│   ├── server.js
│   ├── package.json
│   └── uploads/
└── README.md
```

## Development

### Running Both Servers

1. **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm start
   ```

### Making Changes

- Frontend changes will auto-reload at `http://localhost:3000`
- Backend changes will auto-restart with nodemon
- API changes require backend restart

## Troubleshooting

### Common Issues

1. **Port already in use:**
   - Change port in `backend/server.js` (line 8)
   - Update API_BASE_URL in `frontend/src/services/api.js`

2. **CORS errors:**
   - Ensure backend is running on port 5000
   - Check CORS configuration in `backend/server.js`

3. **File upload issues:**
   - Check `backend/uploads/` directory exists
   - Verify file size and format restrictions

4. **API connection errors:**
   - Verify backend server is running
   - Check network connectivity
   - Review browser console for errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for learning or commercial purposes.
