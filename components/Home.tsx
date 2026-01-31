
import React from 'react';
import { ScanResult } from '../types';

interface HomeProps {
  userName: string;
  onStartScan: () => void;
  history: ScanResult[];
}

const Home: React.FC<HomeProps> = ({ userName, onStartScan, history }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <section className="bg-emerald-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
        <div className="relative z-10">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">Hello, {userName.split(' ')[0]}! 👋</h1>
          <p className="text-emerald-100 text-lg mb-8 max-w-md">Ready to discover the nutritional secrets of your fruits today?</p>
          <button 
            onClick={onStartScan}
            className="bg-white text-emerald-600 font-bold py-3 px-8 rounded-2xl hover:bg-emerald-50 transition-colors shadow-lg active:scale-95"
          >
            Start Scanning
          </button>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-400/20 rounded-full -ml-10 -mb-10 blur-2xl"></div>
      </section>

      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-800">Recent Discoveries</h2>
          {history.length > 0 && (
            <button className="text-sm text-emerald-600 font-semibold hover:underline">View All</button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.587-1.587a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <p className="text-slate-500 font-medium">No fruits scanned yet.</p>
            <p className="text-slate-400 text-sm mt-1">Your recent scans will appear here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {history.map((scan) => (
              <div key={scan.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4 hover:border-emerald-200 transition-colors">
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
                  <img src={scan.image} alt={scan.fruit.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <h3 className="font-bold text-slate-800">{scan.fruit.name}</h3>
                  <p className="text-xs text-slate-400 mb-2">{new Date(scan.date).toLocaleDateString()}</p>
                  <div className="flex gap-1 flex-wrap">
                    <span className="text-[10px] px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-full font-bold">
                      {scan.fruit.confidence}% Match
                    </span>
                    <span className="text-[10px] px-2 py-0.5 bg-amber-50 text-amber-600 rounded-full font-bold">
                      {scan.fruit.nutritionalFacts.calories} cal
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500 mb-4">
            🧬
          </div>
          <h3 className="font-bold text-slate-800 mb-2">Scientific Analysis</h3>
          <p className="text-slate-500 text-sm">Every scan uses advanced AI to identify species and scientific data accurately.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center text-pink-500 mb-4">
            ❤️
          </div>
          <h3 className="font-bold text-slate-800 mb-2">Health Benefits</h3>
          <p className="text-slate-500 text-sm">Learn about vitamins, minerals, and the unique health perks of every fruit you eat.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500 mb-4">
            🥗
          </div>
          <h3 className="font-bold text-slate-800 mb-2">Culinary Tips</h3>
          <p className="text-slate-500 text-sm">Discover new ways to incorporate fresh fruits into your daily recipes and snacks.</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
