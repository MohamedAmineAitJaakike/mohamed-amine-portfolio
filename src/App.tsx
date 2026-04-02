import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CodeNova from './components/CodeNova';
import Process from './components/Process';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-brand-dark text-slate-100 font-sans selection:bg-gold-base/30 selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Process />
        <Skills />
        <CodeNova />
        <Projects />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
