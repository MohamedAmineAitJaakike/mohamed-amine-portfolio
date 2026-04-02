import React from 'react';

const Footer = () => {
  return (
    <footer className="relative bg-brand-base pt-24 pb-8 overflow-hidden">

      {/* Giant Typography Background just like the mockup */}
      <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center overflow-hidden pointer-events-none opacity-[0.03] z-0">
        <h1 className="text-[20vw] font-black uppercase text-white leading-none tracking-tighter mix-blend-overlay">
          AMINE
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-white/10 pb-12">

          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold tracking-tight text-white mb-4">
              Mohamed<span className="text-gold-base">.Amine</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Providing top-tier backend solutions, infrastructure architecture,
              and security administration for modern technical demands.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#about" className="hover:text-gold-base transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-gold-base transition-colors">Services</a></li>
              <li><a href="#projects" className="hover:text-gold-base transition-colors">Projects</a></li>
              <li><a href="#process" className="hover:text-gold-base transition-colors">Process</a></li>
              <li><a href="#contact" className="hover:text-gold-base transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Legal</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-gold-base transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-gold-base transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 tracking-wide uppercase text-sm">Connect</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="mailto:aitjaakikemohamedamine@gmail.com" className="hover:text-gold-base transition-colors">Email Me</a></li>
              <li><a href="https://github.com/MohamedAmineAitJaakike" target="_blank" rel="noreferrer" className="hover:text-gold-base transition-colors">Github</a></li>
              <li><a href="https://www.linkedin.com/in/mohamed-amine-ait-jaakike-869bb4294/" target="_blank" rel="noreferrer" className="hover:text-gold-base transition-colors">LinkedIn</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-gray-500 text-xs font-medium uppercase tracking-wider">
          <p>&copy; {new Date().getFullYear()} Mohamed Amine Portfolio</p>
          <p className="mt-4 md:mt-0">All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
