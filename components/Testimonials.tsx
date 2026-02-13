
import React from 'react';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: "Ricardo Mendes",
      role: "CEO na TechScale",
      content: "Reduzimos nosso CAC em 45% logo no primeiro mês. A equipe da Elite realmente entende o que é escala de verdade.",
      avatar: "https://i.pravatar.cc/150?u=ricardo"
    },
    {
      name: "Juliana Costa",
      role: "Fundadora da Bloom",
      content: "O melhor investimento que fiz este ano. Saímos de um faturamento estagnado para 7 dígitos mensais.",
      avatar: "https://i.pravatar.cc/150?u=juliana"
    },
    {
      name: "Marcos Vinícius",
      role: "Diretor Comercial",
      content: "Transparência total. Os relatórios são claros e o resultado no bolso é ainda mais nítido.",
      avatar: "https://i.pravatar.cc/150?u=marcos"
    }
  ];

  return (
    <section id="depoimentos" className="reveal-section py-32 px-6 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter">RESULTADOS <span className="text-zinc-600">REAIS.</span></h2>
          <p className="text-zinc-400">O que os empresários que decidiram escalar dizem sobre nós.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div key={i} className="glass-card p-10 rounded-3xl">
              <div className="flex items-center gap-4 mb-8">
                <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full grayscale" />
                <div>
                  <h4 className="font-bold text-sm">{review.name}</h4>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-widest">{review.role}</p>
                </div>
              </div>
              <p className="text-zinc-300 italic text-sm leading-relaxed">"{review.content}"</p>
              <div className="mt-8 flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-yellow-500 text-xs">★</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
