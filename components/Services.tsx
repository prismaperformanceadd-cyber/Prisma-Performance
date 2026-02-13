
import React from 'react';

export const Services: React.FC = () => {
  const items = [
    {
      title: "Meta Ads",
      desc: "Domine o Instagram e Facebook com criativos que param o scroll e geram desejo imediato.",
      img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Google Ads",
      desc: "Apareça para quem já quer comprar. Campanhas de intenção de busca que convertem.",
      img: "https://images.unsplash.com/photo-1572021335469-31716248e15c?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Analytics & CRM",
      desc: "Rastreamento completo do funil. Saiba exatamente de onde vem cada centavo de lucro.",
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop"
    }
  ];

  return (
    <section id="servicos" className="reveal-section py-32 px-6 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">NOSSOS <span className="text-cyan-500">PILARES</span></h2>
            <p className="text-zinc-400">Transformamos dados em faturamento através de uma metodologia testada e validada em centenas de nichos.</p>
          </div>
          <button className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 group">
            Ver metodologia completa 
            <span className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {items.map((item, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden rounded-3xl mb-8">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                />
              </div>
              <h3 className="text-2xl font-bold mb-4 font-display">{item.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
