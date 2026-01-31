
import React from 'react';

interface NavbarProps {
  activePage: 'home' | 'scanner' | 'profile';
  onNavigate: (page: 'home' | 'scanner' | 'profile') => void;
  onLogout: () => void;
  userName: string;
}

const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate, onLogout, userName }) => {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold group-hover:scale-105 transition-transform">
            FS
          </div>
          <span className="text-xl font-bold text-slate-800 hidden sm:inline">FruitScan <span className="text-emerald-500">AI</span></span>
        </div>

        <div className="flex items-center gap-2 sm:gap-6">
          <button 
            onClick={() => onNavigate('home')}
            className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
              activePage === 'home' ? 'bg-emerald-50 text-emerald-600' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => onNavigate('scanner')}
            className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
              activePage === 'scanner' ? 'bg-emerald-50 text-emerald-600' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Scan
          </button>
          <button 
            onClick={() => onNavigate('profile')}
            className={`text-sm font-medium px-3 py-2 rounded-lg transition-colors ${
              activePage === 'profile' ? 'bg-emerald-50 text-emerald-600' : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Profile
          </button>
          <button 
            onClick={onLogout}
            className="text-sm font-medium text-red-500 px-3 py-2 hover:bg-red-50 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
