import React from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projectsData';
import { ArrowLeft, Check, AlertCircle } from 'lucide-react';

export default function ProjectDetailPage({ projectId }) {
  const project = projectsData[projectId];

  const handleBackClick = (e) => {
    e.preventDefault();
    window.history.pushState(null, '', '/#projects');
    window.dispatchEvent(new Event('locationchange'));
  };

  // Fallback state if project ID is invalid
  if (!project) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 bg-[#050811] text-slate-100">
        <div className="w-12 h-12 rounded-xl border border-rose-500/30 bg-rose-950/20 text-rose-400 flex items-center justify-center mb-6">
          <AlertCircle size={24} />
        </div>
        <h2 className="text-2xl font-black uppercase tracking-tight text-white mb-2">Project Not Found</h2>
        <p className="text-xs text-slate-400 font-medium max-w-sm mb-6 leading-relaxed">
          The project ID you are trying to view does not exist in our catalog.
        </p>
        <a
          href="/"
          onClick={handleBackClick}
          className="group text-[10px] font-black uppercase tracking-[0.2em] text-white hover:text-slate-200 flex items-center gap-2 underline"
        >
          <ArrowLeft size={12} />
          <span>Return to Homepage</span>
        </a>
      </div>
    );
  }

  const ProjectIcon = project.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-[#050811] text-slate-100"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Back Link */}
        <div className="mb-10 text-left">
          <a
            href="/#projects"
            onClick={handleBackClick}
            className="group inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-colors duration-250 cursor-pointer"
          >
            <ArrowLeft size={12} className="transition-transform duration-250 group-hover:-translate-x-0.5" />
            <span>Back to Portfolio</span>
          </a>
        </div>

        {/* Page Header */}
        <motion.div 
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start text-left space-y-6 mb-16 max-w-4xl"
        >
          <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_10px_rgba(255,255,255,0.05)] animate-pulse-glow">
            {project.category}
          </span>
          
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] select-none">
            {project.title}
          </h1>
        </motion.div>

        {/* Project Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Story details (7 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-left space-y-10"
          >
            
            {/* The Concept */}
            <div className="space-y-4">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">The Overview</h3>
              <p className="text-sm font-medium text-slate-400 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 gap-8 pt-8 border-t border-slate-800/80">
              
              {/* Challenge */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-rose-455">The Technical Challenge</h4>
                <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              {/* Solution */}
              <div className="space-y-3">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Our Engineered Solution</h4>
                <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
                  {project.solution}
                </p>
              </div>

            </div>

            {/* Key Features checklist */}
            <div className="space-y-6 pt-8 border-t border-slate-800/80">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Key Achievements & Features</h3>
              <ul className="space-y-3.5">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-3.5 text-xs sm:text-sm font-bold text-slate-300">
                    <div className="w-5 h-5 rounded-md border border-slate-800 bg-slate-900 text-white flex items-center justify-center shadow-[inset_1px_1px_1.5px_rgba(255,255,255,0.02)] mt-0.5 flex-shrink-0">
                      <Check size={11} strokeWidth={3} />
                    </div>
                    <span className="leading-relaxed text-left">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

          </motion.div>

          {/* Right Column: Spec sheet / Stack details (5 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            
            <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col items-start gap-6 text-left"
              style={{
                boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
              }}
            >
              <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-slate-800/80 pb-3 w-full">
                Project Blueprint
              </h3>

              <div className="space-y-6 w-full text-xs font-bold">
                
                {/* Meta details */}
                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-800/80">
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">Timeline</span>
                    <span className="text-slate-300">3 Months</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">Role</span>
                    <span className="text-slate-300">Design & Code</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-slate-800/80">
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">Type</span>
                    <span className="text-slate-300">Enterprise Product</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-wider text-slate-500 block mb-0.5">Location</span>
                    <span className="text-slate-300">Global</span>
                  </div>
                </div>

                {/* Tech list */}
                <div className="space-y-3 pt-2">
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 block">Core Integration Stack</span>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-bold px-3 py-1.5 rounded-xl border border-slate-850 bg-slate-950 text-slate-400 tracking-tight"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Decorative Branding Quill Callout */}
            <div className="p-8 rounded-2xl bg-slate-950 text-white border border-white/10 shadow-[0_8px_30px_rgba(255,255,255,0.02)] flex items-start gap-4 text-left">
              <div className="w-9 h-9 rounded-xl border border-slate-850 bg-slate-900 text-white flex items-center justify-center flex-shrink-0 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05)]">
                <ProjectIcon size={16} />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-xs font-black uppercase tracking-wider text-white">Autonomic Standards</h4>
                <p className="text-[10px] text-slate-400 leading-relaxed font-medium">
                  This system successfully adheres to our CodeNovai performance blueprint, sustaining operations at sub-100ms API cycles.
                </p>
              </div>
            </div>

          </motion.div>

        </div>

      </div>
    </motion.div>
  );
}
