
import React, { useState, useEffect } from 'react';
import { User, AuthMode, ScanResult } from './types';
import Auth from './components/Auth';
import Navbar from './components/Navbar';
import Scanner from './components/Scanner';
import Profile from './components/Profile';
import Home from './components/Home';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'scanner' | 'profile'>('home');
  const [history, setHistory] = useState<ScanResult[]>([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('fruit_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    const savedHistory = localStorage.getItem('fruit_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('fruit_user', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('fruit_user');
    setCurrentPage('home');
  };

  const handleNewScan = (result: ScanResult) => {
    const newHistory = [result, ...history].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem('fruit_history', JSON.stringify(newHistory));
    
    if (user) {
      const updatedUser = { ...user, scansCount: user.scansCount + 1 };
      setUser(updatedUser);
      localStorage.setItem('fruit_user', JSON.stringify(updatedUser));
    }
  };

  if (!user) {
    return <Auth onAuthSuccess={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar 
        activePage={currentPage} 
        onNavigate={setCurrentPage} 
        onLogout={handleLogout} 
        userName={user.name}
      />
      
      <main className="flex-grow container mx-auto px-4 py-8 max-w-4xl">
        {currentPage === 'home' && (
          <Home 
            userName={user.name} 
            onStartScan={() => setCurrentPage('scanner')} 
            history={history}
          />
        )}
        {currentPage === 'scanner' && (
          <Scanner onResult={handleNewScan} />
        )}
        {currentPage === 'profile' && (
          <Profile user={user} history={history} />
        )}
      </main>

      <Footer />
    </div>
  );
};

export default App;
