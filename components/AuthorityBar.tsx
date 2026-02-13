
import React from 'react';

export const AuthorityBar: React.FC = () => {
  const stats = [
    { label: "Investidos em anúncios", value: "+R$ 10M" },
    { label: "Empresas Escaladas", value: "250+" },
    { label: "ROI Médio", value: "8.5x" },
    { label: "Leads Gerados", value: "+500k" },
    { label: "Retenção de Clientes", value: "98%" },
  ];

  return (
    <div className="py-12 border-y border-zinc-800 bg-[#0a0a0a]">
      <div className="marquee-container">
        <div className="marquee-content">
          {[...stats, ...stats].map((stat, i) => (
            <div key={i} className="flex items-center gap-4 px-12">
              <span className="text-3xl md:text-4xl font-bold font-display text-white">{stat.value}</span>
              <span className="text-xs uppercase tracking-widest text-zinc-500 font-medium">{stat.label}</span>
              <div className="w-1.5 h-1.5 bg-cyan-500 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
