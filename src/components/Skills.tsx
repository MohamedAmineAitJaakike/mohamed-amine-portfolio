import React from 'react';
import { motion } from 'framer-motion';

const skills = [
  { category: "Core & Logic", items: ["Java / JEE", "PHP", "C", "Python", "ASP.NET"], icon: "⚙️" },
  { category: "Web Frameworks", items: ["React", "Laravel", "Spring Boot", "Tailwind CSS"], icon: "🌐" },
  { category: "Databases", items: ["Oracle DBA", "SQL Server", "MySQL"], icon: "🗄️" },
  { category: "Infrastructure", items: ["Docker", "Linux SysAdmin", "Git", "Sécurité"], icon: "🛡️" }
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 relative overflow-hidden bg-brand-base">
      <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-brand-light/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gold-dark/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-gold-base/30 bg-gold-base/10 text-gold-base text-xs font-semibold uppercase tracking-widest mb-4 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
            Services & Expertise
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white drop-shadow-lg">
            Technical <span className="text-gold-base drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">Capabilities</span>
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-base leading-relaxed">
            Exploiting cutting-edge technologies to architect robust, scalable, and secure systems tailored to industrial standards.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid gap-8 md:grid-cols-2 lg:grid-cols-4 relative z-10">
        {skills.map((skillGroup, index) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.15, type: "spring", stiffness: 100 }}
            animate={{ y: [0, -10, 0] }}
            whileHover={{ scale: 1.05, y: -15, rotate: 1 }}
            className="group relative"
            style={{ transition: 'all 0.3s ease' }}
          >
            {/* Animated glowing backdrop */}
            <div className="absolute inset-0 bg-gold-base/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl" />
            
            <div className="relative glass-badge p-6 pt-8 rounded-3xl h-full border border-white/5 group-hover:border-gold-base/40 transition-colors duration-500 bg-brand-dark/80 backdrop-blur-md overflow-hidden">
              
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-base to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 shadow-[0_0_15px_rgba(212,175,55,1)]" />
              
              <motion.div 
                className="text-3xl mb-4 grayscale group-hover:grayscale-0 transition-all duration-300"
                animate={{ rotate: 0 }}
                whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                {skillGroup.icon}
              </motion.div>
              
              <h3 className="text-lg font-bold mb-4 text-white group-hover:text-gold-base transition-colors tracking-wide relative inline-block">
                {skillGroup.category}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold-base group-hover:w-full transition-all duration-500"></span>
              </h3>
              
              <ul className="space-y-4">
                {skillGroup.items.map((item) => (
                  <motion.li 
                    key={item} 
                    className="flex items-center gap-3 group/item"
                    whileHover={{ x: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <span className="w-2 h-2 rounded-full bg-brand-light border border-gold-base/50 group-hover/item:bg-gold-base transition-colors duration-300 shadow-[0_0_8px_rgba(212,175,55,0)] group-hover/item:shadow-[0_0_8px_rgba(212,175,55,0.8)]" />
                    <span className="text-gray-300 text-sm font-medium group-hover/item:text-white transition-colors duration-300">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
