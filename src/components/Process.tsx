import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Map, Code, Rocket } from 'lucide-react';

const processSteps = [
  {
    number: "01.",
    title: "Initial Consultation",
    desc: "Understanding your technical needs, infrastructure goals, and application requirements.",
    icon: <MessageSquare size={20} className="text-gold-base" />
  },
  {
    number: "02.",
    title: "Strategy Development",
    desc: "Drafting a bespoke roadmap tailored to your specific industry constraints (DevOps, Security, Tech stack).",
    icon: <Map size={20} className="text-white" />
  },
  {
    number: "03.",
    title: "Execution & Coding",
    desc: "Building the solution utilizing robust frameworks (Java, Laravel, React) and securing the environment.",
    icon: <Code size={20} className="text-gold-base" />
  },
  {
    number: "04.",
    title: "Deployment & Support",
    desc: "Smooth transition to production, server configuration, and ongoing technical maintenance.",
    icon: <Rocket size={20} className="text-gold-base" />
  }
];

const Process = () => {
  return (
    <section id="process" className="py-16 relative bg-brand-dark overflow-hidden">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-light/40 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full border border-gold-base/30 bg-gold-base/10 text-gold-base text-xs font-semibold uppercase tracking-widest mb-4"
          >
            Process
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-gray-100 drop-shadow-md"
          >
            Simple Technical <span className="text-gold-base drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">Process</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-gray-400 max-w-xl text-base"
          >
            I follow a clear, structured approach to ensure each project is handled with precision, transparency, and care. From the initial architecture to final deployment.
          </motion.p>
        </div>

        {/* Timeline Path Simulation using Grid & CSS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          {/* Abstract wavy line visible on large screens */}
          <div className="hidden lg:block absolute top-[40%] left-0 w-full h-[2px] bg-white/10 z-0" />
          <div className="hidden lg:block absolute top-[40%] left-0 w-[80%] h-[2px] bg-gradient-to-r from-gold-base to-transparent z-0" />

          {processSteps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className={`relative z-10 ${index % 2 === 0 ? 'lg:-mt-12' : 'lg:mt-32'} group`}
            >
              {/* Point on the line */}
              <div className="hidden lg:flex absolute top-12 left-1/2 -translate-x-1/2 -translate-y-[150%] w-6 h-6 rounded-full bg-brand-dark border-4 border-gold-base z-20 shadow-[0_0_15px_rgba(212,175,55,0.6)] group-hover:scale-125 transition-transform duration-300" />
              
              <div className={`glass-badge p-6 rounded-3xl transition-all duration-500 group-hover:shadow-[0_15px_40px_rgba(212,175,55,0.15)] group-hover:border-gold-base/50 ${index === 1 ? 'bg-gradient-to-b from-brand-base to-brand-dark border-gold-base/30' : 'bg-white text-brand-dark'}`}>
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-3xl font-black ${index === 1 ? 'text-white' : 'text-brand-dark'}`}>
                    {step.number}
                  </span>
                  <span className={`w-10 h-10 rounded-full flex items-center justify-center ${index === 1 ? 'bg-white/10' : 'bg-brand-base/5'}`}>
                    {step.icon}
                  </span>
                </div>
                <h3 className={`text-xl font-bold mb-3 ${index === 1 ? 'text-white' : 'text-brand-dark'}`}>
                  {step.title}
                </h3>
                <p className={`text-sm leading-relaxed font-medium tracking-wide ${index === 1 ? 'text-gray-300' : 'text-gray-600'}`}>
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Process;
