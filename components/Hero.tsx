
import React from 'react';

const Hero: React.FC = () => {
  const whatsappMsg = encodeURIComponent("Olá! Gostaria de saber mais sobre os serviços da Passadeira Líder.");
  
  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('servicos');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen flex items-center overflow-hidden bg-blue-900">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1545173168-9f1947eebb9f?auto=format&fit=crop&q=80&w=1920"
          alt="Profissional passando roupa"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-900/40 to-blue-900/20"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 pt-32 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/30 text-blue-100 border border-blue-400/30 mb-8 backdrop-blur-md">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-400 animate-pulse"></span>
            <span className="text-xs md:text-sm font-bold uppercase tracking-widest">Líder em Brasília</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.1]">
            Sua roupa impecável, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">sem esforço.</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-blue-100/80 mb-12 max-w-xl leading-relaxed">
            Economize tempo e energia para o que realmente importa. Passamos suas roupas com técnicas profissionais e entrega ágil.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <a
              href={`https://wa.me/5561999332525?text=${whatsappMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-blue-900 px-10 py-5 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all shadow-2xl flex items-center justify-center gap-3 group active:scale-95"
            >
              Falar no WhatsApp
              <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#servicos"
              onClick={scrollToServices}
              className="border-2 border-white/30 text-white hover:bg-white/10 px-10 py-5 rounded-2xl font-bold text-lg transition-all backdrop-blur-sm flex items-center justify-center active:scale-95"
            >
              Ver Nossos Pacotes
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center gap-8">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <img
                  key={i}
                  src={`https://i.pravatar.cc/150?u=user${i}`}
                  alt="Cliente feliz"
                  className="w-14 h-14 rounded-full border-4 border-blue-900 object-cover shadow-xl"
                />
              ))}
            </div>
            <div className="text-white">
              <div className="flex text-yellow-400 mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <svg key={s} className="w-6 h-6 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-base font-bold text-blue-100">+2000 Roupas passadas/mês</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
