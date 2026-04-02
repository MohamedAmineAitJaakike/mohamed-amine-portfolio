import React from 'react';
import { motion } from 'framer-motion';
import { User, Mail as MailIcon, Briefcase, MapPin } from 'lucide-react';
import { LinkedinIcon } from './icons';

const Contact = () => {
  return (
    <section id="contact" className="py-16 relative bg-brand-dark overflow-hidden">
      <div className="absolute top-1/2 left-1/2 w-[800px] h-[800px] bg-brand-light/30 rounded-full blur-[150px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row gap-16">
        
        {/* Left Side Info */}
        <motion.div 
          className="flex-1 space-y-10"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <div className="inline-block px-3 py-1 rounded-full border border-gold-base/30 bg-gold-base/10 text-gold-base text-xs font-semibold uppercase tracking-widest mb-4">
              Connect With Me
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold leading-tight text-white">
              Do You Like <br/> <span className="text-gold-base">What You See?</span>
            </h2>
            <p className="text-gray-400 mt-4 text-base max-w-md">
              I help businesses and teams create systems that are clean, scalable, and secure. Let's work together to build your strongest infrastructure.
            </p>
          </div>

          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-6">
              <MailIcon className="text-gold-base" size={24} />
              <div>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Email Address</p>
                <a href="mailto:aitjaakikemohamedamine@gmail.com" className="text-white hover:text-gold-base transition-colors font-medium">
                  aitjaakikemohamedamine@gmail.com
                </a>
              </div>
            </div>
            
            <div className="flex items-center gap-6">
              <MapPin className="text-gold-base" size={24} />
              <div>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Location</p>
                <p className="text-white font-medium">Maroc</p>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <LinkedinIcon className="text-gold-base" size={24} />
              <div>
                <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">Professional Network</p>
                <a href="https://www.linkedin.com/in/mohamed-amine-ait-jaakike-869bb4294/" target="_blank" rel="noreferrer" className="text-white hover:text-gold-base transition-colors font-medium">
                  Connect on LinkedIn
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side Form (Mockup matching) */}
        <motion.div 
          className="flex-1"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form className="glass-badge p-8 rounded-3xl" onSubmit={(e) => e.preventDefault()}>
            <h3 className="text-xl font-bold text-white mb-6 tracking-tight">Request a Consultation</h3>
            
            <div className="space-y-6">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                <input 
                  type="text" 
                  placeholder="Full Name"
                  className="w-full bg-brand-dark/50 border border-white/10 rounded-full py-3 pl-12 pr-6 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-gold-base transition-colors"
                />
              </div>

              <div className="relative">
                <MailIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                <input 
                  type="email" 
                  placeholder="Email Address"
                  className="w-full bg-brand-dark/50 border border-white/10 rounded-full py-3 pl-12 pr-6 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-gold-base transition-colors"
                />
              </div>

              <div className="relative">
                <Briefcase className="absolute left-4 top-6 text-gray-500" size={20} />
                <textarea 
                  rows={4}
                  placeholder="Tell me about your project or infrastructure needs..."
                  className="w-full bg-brand-dark/50 border border-white/10 rounded-2xl py-3 pl-12 pr-6 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-gold-base transition-colors resize-none"
                />
              </div>

              <button className="w-full py-3 rounded-full bg-gold-base text-brand-dark text-sm font-bold uppercase tracking-wider hover:bg-gold-light transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                Submit Request
              </button>
            </div>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;
