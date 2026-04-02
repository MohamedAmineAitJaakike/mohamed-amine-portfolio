import React from 'react';
import { motion } from 'framer-motion';
import { Rocket, ShieldCheck, Zap } from 'lucide-react';

const CodeNova = () => {
  return (
    <section id="codenova" className="py-16 relative bg-brand-dark overflow-hidden">
      {/* Dynamic Backgrounds matching premium style */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-light/30 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-[-200px] w-[500px] h-[500px] bg-gold-dark/10 rounded-full blur-[120px] pointer-events-none" />
      
      {/* Background Image Texture */}
      <div 
        className="absolute inset-0 opacity-[0.03] z-0" 
        style={{ backgroundImage: 'url(/assets/skills-bg.png)', backgroundSize: 'cover', backgroundAttachment: 'fixed', backgroundPosition: 'center' }} 
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        
        {/* Left Side: Presentation */}
        <motion.div 
          className="lg:w-1/2 space-y-8"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, type: "spring", stiffness: 50 }}
        >
          <div>
            <div className="inline-block px-4 py-1.5 rounded-full border border-gold-base/30 bg-gold-base/10 text-gold-base text-xs font-semibold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(212,175,55,0.1)]">
              Exclusive Services
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white drop-shadow-md">
              Discover <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold-base to-gold-dark drop-shadow-[0_0_20px_rgba(212,175,55,0.4)]">CodeNova</span>
            </h2>
            <p className="mt-4 text-gray-300 text-base leading-relaxed font-medium">
              CodeNova est mon agence dédiée aux solutions digitales de pointe. Nous transformons vos idées en infrastructures scalables, sécurisées et performantes, conçues sur-mesure pour accélérer votre croissance.
            </p>
          </div>

          <div className="space-y-6">
            {[
              { icon: <Zap size={20} />, title: "High Performance", desc: "Optimised code and robust architectures." },
              { icon: <ShieldCheck size={20} />, title: "Ironclad Security", desc: "Built-in protection reflecting industry standards." },
              { icon: <Rocket size={20} />, title: "Scalable Solutions", desc: "Ready to grow alongside your business needs." }
            ].map((feature, i) => (
               <motion.div 
                 key={i} 
                 className="flex items-start gap-4 p-4 rounded-2xl hover:bg-brand-light/40 transition-colors duration-300 cursor-default"
                 whileHover={{ x: 10 }}
               >
                 <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-brand-base to-brand-dark border border-gold-base/30 flex items-center justify-center text-gold-base shadow-[0_0_10px_rgba(212,175,55,0.2)]">
                   {feature.icon}
                 </div>
                 <div>
                   <h4 className="text-white font-bold text-lg">{feature.title}</h4>
                   <p className="text-gray-400 text-sm mt-1">{feature.desc}</p>
                 </div>
               </motion.div>
            ))}
          </div>
          
          <div className="pt-4">
             <a href="#contact" className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-gold-base to-gold-light text-brand-dark text-sm font-black tracking-wide hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transform hover:-translate-y-1 transition-all duration-300">
               Launch Your Project <span className="ml-2 bg-brand-dark text-gold-base rounded-full p-1">↗</span>
             </a>
          </div>
        </motion.div>

        {/* Right Side: Image Showcase */}
        <motion.div 
          className="lg:w-1/2 relative"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Decorative frame elements */}
          <div className="absolute -inset-4 border-2 border-gold-base/20 rounded-3xl transform rotate-3 scale-105 z-0 transition-transform duration-700 hover:rotate-6" />
          <div className="absolute -inset-4 border-2 border-white/5 rounded-3xl transform -rotate-2 scale-105 z-0" />
          
          <div className="relative z-10 glass-badge p-2 rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] group">
             <div className="absolute inset-0 bg-gold-base/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20 pointer-events-none mix-blend-overlay" />
             <img 
               src="/assets/codenova-project.png" 
               alt="CodeNova Platform" 
               className="w-full h-auto rounded-xl object-cover transform group-hover:scale-105 transition-transform duration-700" 
               onError={(e) => { e.currentTarget.style.display = 'none'; }}
             />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default CodeNova;
