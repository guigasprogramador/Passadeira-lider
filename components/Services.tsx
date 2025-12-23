
import React, { useState } from 'react';
import { PASSADORIA_SERVICES, LAVANDERIA_SERVICES, PACKAGES } from '../constants';

const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'passadoria' | 'lavanderia'>('passadoria');

  const servicesToShow = activeTab === 'passadoria' ? PASSADORIA_SERVICES : LAVANDERIA_SERVICES;

  return (
    <div className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Nossos Preços</h4>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Planos e Avulsos</h2>
          <p className="text-slate-600">Temos pacotes específicos e preços avulsos que atendem a sua necessidade e a do seu bolso. Confira as opções abaixo.</p>
        </div>

        {/* Packages */}
        <div className="mb-20">
          <div className="grid md:grid-cols-1 max-w-3xl mx-auto">
            {PACKAGES.map((pkg, idx) => (
              <div key={idx} className="bg-blue-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl group-hover:scale-110 transition-transform duration-700"></div>
                <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">Mais Popular</span>
                    <h3 className="text-3xl font-bold mb-4">{pkg.name}</h3>
                    <p className="text-blue-100 mb-6 text-lg">{pkg.description}</p>
                    <div className="flex items-center gap-2 text-blue-200">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="font-medium">{pkg.validity}</span>
                    </div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20">
                    <div className="text-sm text-blue-100 mb-1">Por apenas</div>
                    <div className="text-5xl font-bold mb-6">
                      <span className="text-2xl font-normal">R$</span> {pkg.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                    </div>
                    <a
                      href={`https://wa.me/5561999332525?text=${encodeURIComponent("Olá! Gostaria de contratar o " + pkg.name + " de R$ " + pkg.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 }))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-white text-blue-600 py-4 rounded-xl font-bold text-lg hover:bg-slate-50 transition-all shadow-lg active:scale-95"
                    >
                      Assinar Agora
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Individual Items with Tabs */}
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col items-center mb-10">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Peças Avulsas</h3>
            <div className="inline-flex p-1 bg-slate-100 rounded-2xl">
              <button
                onClick={() => setActiveTab('passadoria')}
                className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'passadoria' ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Passadoria
              </button>
              <button
                onClick={() => setActiveTab('lavanderia')}
                className={`px-8 py-3 rounded-xl font-bold transition-all ${activeTab === 'lavanderia' ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Lavanderia
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {servicesToShow.map((item, idx) => (
              <div key={idx} className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex flex-col justify-between hover:shadow-md hover:border-blue-200 transition-all group relative overflow-hidden">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-tight">{item.name}</h4>
                  <div className="text-lg font-bold text-blue-600 shrink-0 ml-2">
                    R$ {item.price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </div>
                </div>
                {item.note && (
                  <div className="text-xs text-slate-500 font-medium italic mt-auto flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {item.note}
                  </div>
                )}
                <div className="absolute bottom-0 right-0 w-12 h-12 bg-blue-500/5 rounded-tl-3xl translate-x-4 translate-y-4"></div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12 space-y-4">
            <p className="text-slate-500 italic">Consulte-nos para outras peças e tecidos especiais.</p>
            <a
              href={`https://wa.me/5561999332525?text=${encodeURIComponent("Olá! Gostaria de um orçamento para outras peças de " + activeTab)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
            >
              Pedir orçamento personalizado
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
