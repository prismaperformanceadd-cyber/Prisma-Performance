
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 py-4">
      <nav className="max-w-7xl mx-auto flex items-center justify-between glass-card px-8 py-4 rounded-full">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">E</span>
          </div>
          <span className="text-xl font-bold font-display tracking-tighter uppercase">Elite Tráfego</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide text-zinc-400">
          <a href="#diferenciais" className="hover:text-white transition-colors">Diferenciais</a>
          <a href="#servicos" className="hover:text-white transition-colors">Serviços</a>
          <a href="#depoimentos" className="hover:text-white transition-colors">Prova Social</a>
        </div>

        <button className="bg-white text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-cyan-500 hover:text-white transition-all duration-300">
          Falar com Especialista
        </button>
      </nav>
    </header>
  );
};
