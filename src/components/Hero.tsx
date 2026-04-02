import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Shield, Settings } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[85vh] pt-24 lg:pt-28 pb-4 flex flex-col justify-center overflow-hidden bg-brand-dark">
      {/* Giant Text Background */}
      <div className="giant-text-bg opacity-40">AMINE</div>

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-light rounded-full blur-[150px] opacity-60 pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-gold-dark/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-4">

        {/* Left Content */}
        <motion.div
          className="lg:col-span-4 space-y-6 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-brand-base/50 text-gray-300 text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
            <Shield size={14} className="text-gold-base" /> Full-Stack & System Admin
          </div>
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-semibold leading-[1.1] tracking-tight">
            Your Tech <br />
            Solutions <br />
            <span className="text-gold-base italic">Partner</span>
          </h1>

          <div className="flex gap-4 pt-4">
            <a href="https://github.com/MohamedAmineAitJaakike" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-base hover:text-brand-dark transition-all">
              <GithubIcon size={20} />
            </a>
            <a href="https://www.linkedin.com/in/mohamed-amine-ait-jaakike-869bb4294/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-gold-base hover:text-brand-dark transition-all">
              <LinkedinIcon size={20} />
            </a>
          </div>
        </motion.div>

        {/* Center Portrait */}
        <motion.div
          className="lg:col-span-4 flex justify-center items-end relative h-[350px] lg:h-[500px] order-1 lg:order-2"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src="/assets/profile-side-full.png"
            alt="Mohamed Amine Ait Jaakike"
            className="w-[90%] md:w-[70%] lg:w-[120%] h-auto max-h-[700px] object-cover object-top drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative z-20"
            style={{
              maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)'
            }}
          />
        </motion.div>

        {/* Right Content / Badges */}
        <motion.div
          className="lg:col-span-4 flex flex-col justify-center items-center lg:items-end order-3 space-y-6"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          <div className="glass-badge p-4 rounded-2xl max-w-xs text-left">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-brand-light border border-white/10 flex items-center justify-center text-xs text-gold-base font-bold">IT</div>
                <div className="w-8 h-8 rounded-full bg-brand-base border border-white/10 flex items-center justify-center text-xs text-gold-base font-bold">Dev</div>
                <div className="w-8 h-8 rounded-full bg-brand-dark border border-white/10 flex items-center justify-center text-xs text-gold-base font-bold">Sec</div>
              </div>
              <div className="flex items-center text-gold-base">
                ★★★★★ <span className="text-white text-xs ml-1 font-bold">5.0</span>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed font-medium">
              Strategic IT guidance for your tech and business needs. Let's build your strongest infrastructure together.
            </p>
          </div>

          <a href="#projects" className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gold-base text-brand-dark text-sm font-bold tracking-wide hover:bg-gold-light transition-all shadow-lg mt-4">
            Start your project <span className="ml-2 bg-white rounded-full p-1 text-brand-dark">↗</span>
          </a>
        </motion.div>

      </div>

      {/* Footer Stats Line in Hero */}
      <motion.div
        className="w-full border-t border-white/5 mt-auto bg-brand-base/20 py-8 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex items-center gap-4">
            <CheckCircle2 className="text-gold-base" size={32} />
            <div>
              <h4 className="text-xl font-bold">15+</h4>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">GitHub Projects</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Shield className="text-gold-base" size={32} />
            <div>
              <h4 className="text-xl font-bold">100%</h4>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Secured Code</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Settings className="text-gold-base" size={32} />
            <div>
              <h4 className="text-xl font-bold">3+</h4>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Pro Certificates</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <CheckCircle2 className="text-gold-base" size={32} />
            <div>
              <h4 className="text-xl font-bold">24/7</h4>
              <p className="text-xs text-gray-400 font-medium uppercase tracking-wider">Dedicated</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
