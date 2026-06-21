import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import ParticleText from './ParticleText';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemLeftVariants = {
    hidden: { opacity: 0, x: -60 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: 'spring', damping: 25, stiffness: 100, duration: 0.8 } 
    }
  };

  const itemRightVariants = {
    hidden: { opacity: 0, x: 60 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { type: 'spring', damping: 25, stiffness: 100, duration: 0.8 } 
    }
  };

  const handleExploreClick = (e) => {
    e.preventDefault();
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWorkClick = (e) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full pt-32 pb-24 md:pt-40 md:pb-40 overflow-hidden">
      
      {/* Background Watermark/Typography (CODENOVAI in background, animated with particles) */}
      <div className="absolute top-36 md:top-48 left-0 right-0 w-full overflow-hidden pointer-events-none select-none z-0">
        <ParticleText text="CODENOVAI" />
      </div>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Left Side: Branding, Tagline, & CTAs */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start text-left space-y-8 max-w-2xl"
        >
          
          {/* Headlines */}
          <div className="space-y-4">
            <motion.h1 
              variants={itemLeftVariants}
              className="text-5xl sm:text-7xl font-black uppercase tracking-tight text-white leading-[0.95] select-none"
            >
              We Are <br />
              Code<span className="text-white">Novai</span>
            </motion.h1>
            <motion.h2 
              variants={itemRightVariants}
              className="text-[10px] font-black uppercase tracking-[0.3em] text-white"
            >
              [ Design // Software Engineering ]
            </motion.h2>
          </div>

          {/* Subtext */}
          <motion.p 
            variants={itemLeftVariants}
            className="text-sm font-medium text-slate-400 max-w-lg leading-relaxed"
          >
            We design and build bespoke digital systems, modular application cores, and high-performance neural protocols. Driven by aesthetic precision, engineered for absolute scaling.
          </motion.p>

          {/* Call to Actions */}
          <motion.div 
            variants={itemRightVariants}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button 
              onClick={handleExploreClick}
              className="bg-white text-slate-950 text-[11px] font-black uppercase tracking-[0.2em] px-6 py-4 rounded-xl border border-white/20 hover:bg-slate-200 hover:text-slate-900 transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
            >
              <span>Explore Platform</span>
              <ArrowUpRight size={14} />
            </button>
            
            <a 
              href="#projects"
              onClick={handleWorkClick}
              className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-300 hover:text-white transition-colors duration-300 flex items-center gap-1.5 py-4 px-6 border border-slate-800 rounded-xl hover:bg-slate-900/60"
            >
              <span>View Case Studies</span>
              <ArrowUpRight size={13} className="text-slate-500" />
            </a>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
