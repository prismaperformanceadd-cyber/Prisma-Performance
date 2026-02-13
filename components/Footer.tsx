
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 border-t border-zinc-900 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-zinc-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">E</span>
            </div>
            <span className="text-xl font-bold font-display tracking-tighter uppercase">Elite Tráfego</span>
          </div>

          <div className="flex gap-12 text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-600">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>

          <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-medium">
            Copyright 2026 Gestão de Tráfego Elite
          </p>
        </div>
        
        <div className="mt-20 pt-10 border-t border-zinc-900 text-center">
           <p className="text-6xl md:text-[10rem] font-black tracking-tighter text-zinc-900/50 leading-none select-none">
             ELITE TRAFFIC
           </p>
        </div>
      </div>
    </footer>
  );
};
