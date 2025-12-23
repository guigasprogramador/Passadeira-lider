
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <section id="home">
          <Hero />
        </section>
        <section id="sobre" className="bg-white scroll-mt-24">
          <About />
        </section>
        <Features />
        <section id="servicos" className="scroll-mt-24">
          <Services />
        </section>
        <section id="contato" className="bg-slate-50 scroll-mt-24">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
