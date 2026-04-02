import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#skills' },
    { name: 'CodeNova', href: '#codenova' },
    { name: 'Projects', href: '#projects' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-6'}`}
    >
      <div className={`mx-auto max-w-[1400px] px-6 lg:px-8 transition-all duration-500 ${isScrolled ? 'w-[98%] lg:w-[90%] xl:w-[85%] rounded-full bg-brand-base/80 backdrop-blur-xl border border-white/5 shadow-2xl py-3' : 'w-full'}`}>
        <div className="flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-gold-base/50 group-hover:border-gold-base transition-colors shadow-[0_0_15px_rgba(212,175,55,0.3)] group-hover:shadow-[0_0_25px_rgba(212,175,55,0.6)]">
              <img
                src="/assets/ai-generated.png"
                alt="Logo"
                className="w-full h-full object-cover"
                onError={(e) => { e.currentTarget.src = '/assets/profile-hero.jpg'; }}
              />
            </div>
            <span className="text-lg font-bold tracking-tight text-white transition-colors hidden lg:block group-hover:text-gold-base">
              Mohamed<span className="text-gold-base group-hover:text-white">.Amine</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-3 lg:space-x-5">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-[11px] lg:text-[12px] uppercase tracking-wider font-semibold text-gray-300 hover:text-gold-base transition-colors">
                {link.name}
              </a>
            ))}
          </nav>

          <a href="#contact" className="hidden md:flex items-center justify-center px-4 py-2 lg:px-6 lg:py-2.5 rounded-full bg-gold-base text-brand-dark text-[13px] lg:text-sm font-bold tracking-wide hover:bg-gold-light transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] shrink-0">
            Hire Me <span className="ml-2 font-black">↗</span>
          </a>

          {/* Mobile menu button */}
          <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-brand-base border-b border-white/10 px-6 py-4 absolute w-full top-full"
        >
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-sm font-medium uppercase tracking-wider text-gray-300 hover:text-gold-base transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
