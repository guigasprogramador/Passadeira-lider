
import React from 'react';
import { CONTACT_INFO, OPENING_HOURS } from '../constants';

const Contact: React.FC = () => {
  const mapsUrl = "https://www.google.com/maps/search/?api=1&query=A+Passadeira+Lider+Scls+315+Bloco+C+Loja+33+Asa+Sul+Brasilia";
  const whatsappUrl = `https://wa.me/5561999332525?text=${encodeURIComponent("Olá! Gostaria de falar sobre os serviços da Passadeira Líder.")}`;

  return (
    <div className="py-20 container mx-auto px-4 md:px-6">
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-1">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Entre em Contato</h2>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Localização</h4>
                <p className="text-slate-600">{CONTACT_INFO.address}</p>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold hover:underline mt-2 inline-block">Ver no Maps</a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Telefones</h4>
                <p className="text-slate-600">{CONTACT_INFO.phone}</p>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold hover:underline">{CONTACT_INFO.whatsapp}</a>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-lg">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">E-mail</h4>
                <a href={`mailto:${CONTACT_INFO.email}`} className="text-slate-600 hover:text-blue-600 transition-colors">{CONTACT_INFO.email}</a>
              </div>
            </div>
          </div>
        </div>

        {/* Working Hours */}
        <div className="lg:col-span-1 bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
          <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Horários
          </h3>
          <div className="space-y-4">
            {OPENING_HOURS.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-50 last:border-0">
                <span className={`font-medium ${item.day === 'Domingo' ? 'text-slate-400' : 'text-slate-700'}`}>{item.day}</span>
                <span className={`${item.day === 'Domingo' ? 'text-red-400 font-bold' : 'text-blue-600 font-semibold'}`}>{item.hours}</span>
              </div>
            ))}
          </div>
          <div className="mt-8 p-4 bg-blue-50 rounded-xl text-blue-700 text-sm font-medium text-center">
            Estamos prontos para lhe atender! 👋
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="lg:col-span-1 h-full min-h-[400px]">
          <div className="w-full h-full rounded-3xl overflow-hidden shadow-xl relative bg-slate-200 group">
            <img 
              src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&q=80&w=800" 
              alt="Mapa" 
              className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center p-6 text-center">
              <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl max-w-xs">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-white mx-auto mb-4 animate-bounce">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Asa Sul, Brasília</h4>
                <p className="text-sm text-slate-600 mb-6">Scls 315 Bloco C Loja 33</p>
                <a 
                  href={mapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold text-sm block hover:bg-blue-700 shadow-md"
                >
                  Abrir no Waze / Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
