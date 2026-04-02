import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-16 relative bg-brand-base">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-gold-base/30 bg-gold-base/10 text-gold-base text-xs font-semibold uppercase tracking-widest mb-4">
            About Me
          </div>
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            Do You Like <br /> <span className="text-gold-base">What You See?</span>
          </h2>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
        <motion.div
          className="flex-1 w-full"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative rounded-t-full rounded-b-3xl overflow-hidden border-4 border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="absolute inset-0 bg-gold-base/10 hover:bg-transparent transition-colors duration-500 z-10" />
            <img
              src="/assets/profile-hero.jpg"
              alt="About me"
              className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700 grayscale-[20%]"
              onError={(e) => { e.currentTarget.src = '/assets/profile-full.jpg'; }}
            />
          </div>
        </motion.div>

        <motion.div
          className="flex-1 space-y-8"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p className="text-gray-300 text-base leading-relaxed font-medium">
            Je suis Mohamed Amine Ait Jaakike, un ingénieur passionné par l'écosystème web et la robustesse des systèmes.
            Je conçois des solutions performantes, des bases de données complexes aux interfaces dynamiques, tout en
            gardant un œil strict sur la sécurité.
          </p>
          <p className="text-gray-400 text-md leading-relaxed">
            Je contribue activement sur GitHub avec de multiples répertoires (Java, PHP, C, Python) et je m'investis
            à proposer un code de haute qualité pour relever les défis industriels d'aujourd'hui, qu'ils soient orientés
            système ou applicatif web.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-6">
            <div className="glass-badge p-5 rounded-2xl border-l-[3px] border-l-gold-base">
              <h4 className="text-2xl font-bold text-white">3+</h4>
              <p className="text-sm text-gold-base mt-1 font-semibold">Years Active</p>
            </div>
            <div className="glass-badge p-5 rounded-2xl border-l-[3px] border-l-gold-base">
              <h4 className="text-2xl font-bold text-white">100%</h4>
              <p className="text-sm text-gold-base mt-1 font-semibold">Scalable Code</p>
            </div>
          </div>

          <div className="pt-4">
            <a href="#contact" className="inline-block text-gold-base font-bold uppercase tracking-widest text-sm hover:text-gold-light transition-colors border-b-2 border-gold-base pb-1">
              Let's work together
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
