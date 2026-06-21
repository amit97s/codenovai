import React from 'react';
import { motion } from 'framer-motion';
import { projectsData } from '../data/projectsData';
import { ArrowRight } from 'lucide-react';

export default function Projects() {
  const handleProjectClick = (e, projectId) => {
    e.preventDefault();
    window.history.pushState(null, '', `/projects/${projectId}`);
    window.dispatchEvent(new Event('locationchange'));
  };

  // Render the first 4 projects on the homepage as "Featured Work"
  const featuredProjects = Object.values(projectsData).slice(0, 4);

  return (
    <section id="projects" className="relative w-full py-24 md:py-32 overflow-hidden border-t border-slate-800/60 bg-[#050811]">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left space-y-6 mb-16 md:mb-24 max-w-3xl">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(255,255,255,0.08)] animate-pulse-glow"
          >
            Featured Work
          </span>
          
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] select-none">
            Digital Products & <br className="hidden sm:inline" />
            Engineering Case Studies
          </h2>
          
          <p className="text-sm font-medium text-slate-400 max-w-xl leading-relaxed">
            Explore our portfolio of high-performance web storefronts, mobile systems, enterprise ERPs, and automated cloud systems built for growth.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {featuredProjects.map((project, index) => {
            const ProjectIcon = project.icon;
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: isEven ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.8, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between p-8 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] hover:bg-slate-900/70 hover:border-white/30 transition-all duration-300 group hover:shadow-[0_20px_50px_rgba(255,255,255,0.02)]"
                style={{
                  boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
                }}
              >
                <div className="space-y-6 text-left">
                  
                  {/* Category & Icon Row */}
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-white bg-slate-900/40 px-3 py-1 rounded-full border border-white/20 shadow-[inset_0_0_8px_rgba(255,255,255,0.05)]">
                      {project.category}
                    </span>
                    <div className="w-10 h-10 rounded-xl border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_1.5px_rgba(255,255,255,0.05)]">
                      <ProjectIcon size={18} strokeWidth={2} />
                    </div>
                  </div>

                  {/* Title & Short Description */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-white transition-colors duration-250">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
                      {project.shortDescription}
                    </p>
                  </div>

                  {/* Badges list */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-bold px-2.5 py-0.5 rounded bg-slate-800/60 border border-slate-700/35 text-slate-350"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="text-[9px] font-bold text-slate-500 self-center">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                </div>

                {/* View Details Button */}
                <div className="pt-8 mt-8 border-t border-slate-800/80">
                  <a
                    href={`/projects/${project.id}`}
                    onClick={(e) => handleProjectClick(e, project.id)}
                    className="group/btn w-full py-4 bg-white hover:bg-slate-200 text-slate-950 text-xs font-black uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </a>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
