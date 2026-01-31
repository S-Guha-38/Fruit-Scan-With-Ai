
import React from 'react';
import { User, ScanResult } from '../types';

interface ProfileProps {
  user: User;
  history: ScanResult[];
}

const Profile: React.FC<ProfileProps> = ({ user, history }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-emerald-500 to-teal-500"></div>
        <div className="relative pt-8">
          <div className="w-32 h-32 bg-white p-1 rounded-full mx-auto shadow-lg relative z-10">
            <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-4xl overflow-hidden border-4 border-white">
              {user.profilePic ? (
                <img src={user.profilePic} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <span>👤</span>
              )}
            </div>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mt-4">{user.name}</h2>
          <p className="text-slate-500">{user.email}</p>
          
          <div className="flex items-center justify-center gap-8 mt-8 border-t border-slate-50 pt-8">
            <div className="text-center">
              <p className="text-2xl font-black text-emerald-600">{user.scansCount}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Scans</p>
            </div>
            <div className="text-center border-x border-slate-100 px-8">
              <p className="text-2xl font-black text-blue-600">{history.length}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">History</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-amber-600">Pro</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Account</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold text-slate-800 mb-6">Scan History</h3>
        {history.length === 0 ? (
          <p className="text-slate-400 text-center py-8">Your history is empty.</p>
        ) : (
          <div className="space-y-4">
            {history.map((scan) => (
              <div key={scan.id} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100 group">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 flex-shrink-0">
                  <img src={scan.image} alt={scan.fruit.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-slate-800">{scan.fruit.name}</h4>
                    <span className="text-[10px] text-slate-400">{new Date(scan.date).toLocaleDateString()}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">{scan.fruit.healthBenefits[0]}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
