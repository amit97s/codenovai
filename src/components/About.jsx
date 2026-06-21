import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, ArrowRight, Briefcase, Award, Users, Clock } from 'lucide-react';

export default function About() {
  const stats = [
    { id: 1, value: '50+', label: 'Projects Delivered', icon: Briefcase },
    { id: 2, value: '20+', label: 'Happy Clients', icon: Award },
    { id: 3, value: '5+', label: 'Team Members', icon: Users },
    { id: 4, value: '24/7', label: 'Technical Support', icon: Clock }
  ];

  const handleLearnMore = (e) => {
    e.preventDefault();
    window.history.pushState(null, '', '/about');
    window.dispatchEvent(new Event('locationchange'));
  };

  return (
    <section id="about" className="relative w-full py-24 md:py-32 overflow-hidden border-t border-slate-800/60 bg-[#050811]">
      
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20 items-center">
          
          {/* Left Side: About Details (7 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left space-y-8"
          >
            
            {/* Badge & Main Heading */}
            <div className="space-y-6">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(255,255,255,0.08)]">
                About Us
              </span>
              
              <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] select-none">
                We Turn Ideas Into <br />
                Scalable Digital Solutions
              </h2>
            </div>

            {/* Description */}
            <p className="text-sm font-medium text-slate-400 max-w-xl leading-relaxed">
              We help businesses grow through modern websites, mobile applications, and intelligent automation solutions. Our focus is to create fast, scalable, and user-friendly digital products that deliver real business value under our CodeNovai design standards.
            </p>

            {/* Mission & Vision Grid */}
            <div id="vision" className="grid grid-cols-1 sm:grid-cols-2 gap-8 w-full pt-4 border-t border-slate-800/80">
              
              {/* Mission */}
              <div className="space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_1.5px_rgba(255,255,255,0.05)]">
                    <Target size={16} strokeWidth={2.2} />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-white">
                    Our Mission
                  </h3>
                </div>
                <p className="text-xs font-medium text-slate-400 leading-relaxed">
                  To help businesses embrace technology through innovative digital solutions that improve efficiency, customer experience, and growth.
                </p>
              </div>

              {/* Vision */}
              <div className="space-y-3.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_1.5px_rgba(255,255,255,0.05)]">
                    <Eye size={16} strokeWidth={2.2} />
                  </div>
                  <h3 className="text-sm font-black uppercase tracking-wider text-white">
                    Our Vision
                  </h3>
                </div>
                <p className="text-xs font-medium text-slate-400 leading-relaxed">
                  To become a trusted technology partner for businesses by delivering reliable, scalable, and future-ready digital products.
                </p>
              </div>

            </div>

            {/* CTA Button */}
            <a 
              href="/about"
              onClick={handleLearnMore}
              className="group text-[11px] font-black uppercase tracking-[0.2em] text-slate-350 hover:text-white border border-slate-800 hover:border-white/50 hover:bg-slate-900/60 hover:text-white transition-all duration-300 flex items-center gap-2.5 py-4 px-8 rounded-xl cursor-pointer w-fit"
            >
              <span>Learn More About Us</span>
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>

          </motion.div>

          {/* Right Side: Imagery & Stats Overlay (5 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative w-full flex flex-col gap-8"
          >
            
            {/* Image Collage Frame */}
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.4)]"
              style={{
                boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" 
                alt="Studio Workspace"
                className="w-full h-full object-cover select-none filter brightness-75 contrast-100"
              />
              {/* Abstract overlay pattern */}
              <div className="absolute inset-0 bg-[#050811]/30 pointer-events-none mix-blend-multiply" />
            </div>

            {/* 2x2 Stats Grid Overlay/Below */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => {
                const StatIcon = stat.icon;
                return (
                  <div
                    key={stat.id}
                    className="p-5 rounded-2xl bg-slate-900/40 border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col items-start gap-3 hover:bg-slate-900/80 hover:border-white/20 hover:shadow-[0_15px_35px_rgba(255,255,255,0.01)] transition-all duration-300"
                    style={{
                      boxShadow: 'inset 1px 1px 2px rgba(255, 255, 255, 0.02)'
                    }}
                  >
                    <div className="w-8 h-8 rounded-lg border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_1.5px_rgba(255,255,255,0.05)]">
                      <StatIcon size={15} strokeWidth={2.2} />
                    </div>
                    <div className="space-y-0.5 text-left">
                      <h4 className="text-2xl font-black text-white tracking-tight leading-none">
                        {stat.value}
                      </h4>
                      <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
