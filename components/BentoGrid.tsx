
import React from 'react';

export const BentoGrid: React.FC = () => {
  return (
    <section id="diferenciais" className="reveal-section py-32 px-6 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">POR QUE SOMOS <span className="text-zinc-600">DIFERENTES?</span></h2>
          <p className="text-zinc-400 max-w-xl mx-auto">Não somos apenas apertadores de botões. Somos parceiros estratégicos do seu lucro.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
          {/* Card 1: Large Feature */}
          <div className="md:col-span-2 md:row-span-2 glass-card p-10 rounded-3xl flex flex-col justify-end group hover:border-cyan-500/50 transition-all">
            <div className="mb-auto">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center text-cyan-400 mb-6">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
              </div>
            </div>
            <h3 className="text-3xl font-bold mb-4 font-display">Escalabilidade Agressiva</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">Utilizamos algoritmos preditivos e análise de dados em tempo real para encontrar janelas de oportunidade antes da concorrência.</p>
          </div>

          {/* Card 2: Medium */}
          <div className="md:col-span-2 glass-card p-10 rounded-3xl flex items-center gap-8 group hover:border-blue-500/50 transition-all">
            <div className="flex-1">
              <h3 className="text-2xl font-bold mb-2 font-display">Custo Imbatível</h3>
              <p className="text-zinc-400 text-sm">O melhor custo-benefício do mercado premium. Estrutura enxuta focada no seu ROI.</p>
            </div>
            <div className="hidden sm:block w-32 h-32 bg-blue-600/20 rounded-2xl overflow-hidden">
               <img src="https://images.unsplash.com/photo-1553729459-efe14ef6055d?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover opacity-50 grayscale" />
            </div>
          </div>

          {/* Card 3: Small */}
          <div className="glass-card p-10 rounded-3xl flex flex-col justify-center group hover:border-purple-500/50 transition-all">
            <span className="text-4xl mb-4">⚡</span>
            <h3 className="text-xl font-bold font-display">Setup em 24h</h3>
            <p className="text-zinc-500 text-xs mt-2">Agilidade máxima na implementação.</p>
          </div>

          {/* Card 4: Small */}
          <div className="glass-card p-10 rounded-3xl flex flex-col justify-center group hover:border-emerald-500/50 transition-all">
            <span className="text-4xl mb-4">🎯</span>
            <h3 className="text-xl font-bold font-display">Targeting Laser</h3>
            <p className="text-zinc-500 text-xs mt-2">Públicos ultra-qualificados.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
