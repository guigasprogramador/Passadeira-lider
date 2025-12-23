
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="py-20 container mx-auto px-4 md:px-6">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-100 rounded-full z-0"></div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-slate-100 rounded-full z-0"></div>
          <img
            src="https://picsum.photos/seed/laundry-service/800/600"
            alt="Nossa Loja"
            className="rounded-2xl shadow-2xl relative z-10 w-full"
          />
          <div className="absolute bottom-6 left-6 bg-white p-6 rounded-xl shadow-lg z-20 flex items-center gap-4">
            <div className="text-blue-600 font-bold text-4xl leading-none">15+</div>
            <div className="text-slate-600 text-sm font-semibold uppercase tracking-wider leading-tight">
              Anos de<br />Experiência
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Sobre Nós</h4>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 leading-tight">
            Excelente Passadoria na Cidade de Brasília
          </h2>
          <p className="text-slate-600 text-lg mb-6 leading-relaxed">
            Quer ajuda para passar suas roupas ou tem algumas peças que exijam cuidados especiais? 
            A <strong>Passadeira Lider</strong> oferece os melhores serviços para que você não precise mais se preocupar.
          </p>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">
            Depois de uma semana cansativa de trabalho, a última coisa que você quer fazer é passar roupas. 
            Economize energia e seu tempo precioso conosco. Nossa técnica une tradição e modernidade para um resultado perfeito.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h5 className="font-bold text-slate-900">Rapidez</h5>
                <p className="text-sm text-slate-500">Entrega ágil</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h5 className="font-bold text-slate-900">Qualidade</h5>
                <p className="text-sm text-slate-500">Técnicas modernas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
