import React, { useState } from 'react';
import { AdminProvider, useAdmin } from './contexts/AdminContext';
import Header from './components/Header/Header';
import Navigation from './components/Navigation/Navigation';
import AdminNavigation from './components/AdminNavigation/AdminNavigation';
import Home from './pages/Home/Home';
import Teams from './pages/Teams/Teams';
import Players from './pages/Players/Players';
import Fixtures from './pages/Fixtures/Fixtures';
import Standings from './pages/Standings/Standings';
import News from './pages/News/News';
import AdminDashboard from './pages/Admin/AdminDashboard';
import AdminTeams from './pages/Admin/AdminTeams';
import AdminPlayers from './pages/Admin/AdminPlayers';
import AdminFixtures from './pages/Admin/AdminFixtures';
import AdminNews from './pages/Admin/AdminNews';
import Login from './pages/Admin/Login';
import Footer from './components/Footer/Footer';
import './App.css';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const { isAdmin } = useAdmin();
  
  const renderPage = () => {
    if (isAdmin) {
      switch(currentPage) {
        case 'admin-dashboard': return <AdminDashboard setCurrentPage={setCurrentPage} />;
        case 'admin-teams': return <AdminTeams />;
        case 'admin-players': return <AdminPlayers />;
        case 'admin-fixtures': return <AdminFixtures />;
        case 'admin-news': return <AdminNews />;
        default: return <AdminDashboard setCurrentPage={setCurrentPage} />;
      }
    } else {
      switch(currentPage) {
        case 'teams': return <Teams />;
        case 'players': return <Players />;
        case 'fixtures': return <Fixtures />;
        case 'standings': return <Standings />;
        case 'news': return <News />;
        case 'login': return <Login setCurrentPage={setCurrentPage} />;
        default: return <Home />;
      }
    }
  };

  return (
    <div className="app">
      <Header setCurrentPage={setCurrentPage} />
      {isAdmin ? (
        <AdminNavigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      ) : (
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      )}
      <main className="main-content container-fluid py-4">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <AdminProvider>
      <AppContent />
    </AdminProvider>
  );
}

export default App;