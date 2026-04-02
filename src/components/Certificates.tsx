import React from 'react';
import { motion } from 'framer-motion';
import { Award, ArrowRight } from 'lucide-react';

const certificates = [
  { title: "FreeCodeCamp Developer", file: "freecodecamp.pdf", org: "FreeCodeCamp" },
  { title: "SQL Basic Certification", file: "sql_basic certificate.pdf", org: "HackerRank" },
  { title: "SQL Intermediate Level", file: "sql_intermediate certificate.pdf", org: "HackerRank" },
  { title: "SQL Advanced Processing", file: "sql_intermediate_certificate_2.pdf", org: "HackerRank" }
];

const Certificates = () => {
  return (
    <section id="certificates" className="py-16 relative bg-brand-base overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold-dark/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 text-center mb-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block px-3 py-1 rounded-full border border-gold-base/30 bg-gold-base/10 text-gold-base text-xs font-semibold uppercase tracking-widest mb-3">
            Validation
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Professional <span className="text-gold-base">Certifications</span></h2>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-6 grid gap-6 md:grid-cols-2 relative z-10">
        {certificates.map((cert, index) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="flex items-center justify-between p-6 bg-brand-dark border border-white/5 rounded-3xl hover:border-gold-base/50 transition-all group shadow-2xl"
          >
            <div className="flex items-center gap-6">
              <div className="p-4 bg-brand-base border border-white/5 rounded-xl group-hover:bg-gold-base/10 transition-colors">
                <Award size={28} className="text-gold-base" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-gold-base transition-colors">{cert.title}</h3>
                <p className="text-sm text-gray-500 font-medium tracking-wide uppercase mt-1">{cert.org}</p>
              </div>
            </div>
            <a 
              href={`/assets/${cert.file}`} 
              target="_blank" 
              rel="noreferrer"
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-gold-base hover:text-brand-dark hover:border-gold-base transition-all"
              title="View Certificate"
            >
              <ArrowRight size={20} />
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Certificates;
