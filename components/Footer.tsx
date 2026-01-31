
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-100 py-10 mt-12">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
            FS
          </div>
          <span className="text-lg font-bold text-slate-800">FruitScan AI</span>
        </div>
        <p className="text-slate-400 text-sm mb-6">Empowering healthy choices through intelligent fruit recognition.</p>
        <div className="flex flex-col items-center">
          <span className="text-slate-300 text-[10px] uppercase font-bold tracking-widest mb-1">Created By</span>
          <span className="text-slate-700 font-bold hover:text-emerald-600 transition-colors cursor-default">Shimanta Guha</span>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-50 text-[11px] text-slate-400">
          © {new Date().getFullYear()} FruitScan AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
