
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/80 to-[#050505] z-10" />
        <img 
          src="https://images.unsplash.com/photo-1551288049-bbbda536639a?q=80&w=2070&auto=format&fit=crop" 
          alt="Data Background" 
          className="w-full h-full object-cover grayscale opacity-30"
        />
      </div>

      <div className="relative z-20 max-w-5xl mx-auto text-center">
        <div className="inline-block px-4 py-1.5 mb-6 glass-card rounded-full text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
          Gestão de Tráfego de Elite
        </div>
        
        <h1 className="hero-title text-6xl md:text-8xl font-black mb-8 leading-[0.9] tracking-tighter">
          DOMINE O MERCADO COM <span className="gradient-text">TRÁFEGO DE ALTA</span> PERFORMANCE.
        </h1>
        
        <p className="hero-sub text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          Estratégias de escala para empresários que buscam resultados exponenciais e o melhor custo-benefício do mercado.
        </p>

        <div className="hero-cta">
          <button className="group relative bg-cyan-600 hover:bg-cyan-500 text-white text-lg font-bold px-10 py-5 rounded-full transition-all duration-300 animate-pulse-slow">
            <span className="relative z-10">Quero Escalar meu Negócio</span>
            <div className="absolute inset-0 rounded-full bg-cyan-400 blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
          </button>
          <p className="mt-4 text-xs text-zinc-500 tracking-widest uppercase">Comece a vender mais hoje mesmo</p>
        </div>
      </div>

      {/* Abstract Decorations */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
      </div>
    </section>
  );
};
