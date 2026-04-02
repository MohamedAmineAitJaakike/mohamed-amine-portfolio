import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Database } from 'lucide-react';
import projectsData from '../data/projects.json';

const Projects = () => {
  return (
    <section id="projects" className="py-16 relative bg-brand-dark">
      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block px-3 py-1 rounded-full border border-gold-base/30 bg-gold-base/10 text-gold-base text-xs font-semibold uppercase tracking-widest mb-3">
            Showcase
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Featured <span className="text-gold-base">Projects</span></h2>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectsData.map((project, index) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (index % 6) * 0.1 }}
            className="flex flex-col bg-brand-light/30 rounded-3xl p-6 border border-white/5 hover:border-gold-base/30 transition-all shadow-xl group"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-4 bg-brand-dark rounded-xl text-gold-base shadow-inner group-hover:bg-gold-base group-hover:text-brand-dark transition-all">
                <Database size={24} />
              </div>
              <a href={project.html_url} target="_blank" rel="noreferrer" className="text-gray-500 hover:text-gold-base transition-colors">
                <ExternalLink size={20} />
              </a>
            </div>
            <h3 className="text-lg font-bold text-white mb-2 tracking-tight group-hover:text-gold-base transition-colors">
              {project.name.replace(/-/g, ' ')}
            </h3>
            <p className="text-gray-400 text-sm mb-8 flex-grow line-clamp-3 leading-relaxed">
              {project.description || "Production-grade system implementation developed to solve specific technical constraints."}
            </p>
            <div className="flex items-center gap-2 mt-auto pt-4 border-t border-white/5">
              <span className="text-xs font-black text-gold-base uppercase tracking-wider">
                {project.language || "Multi-Stack"}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
