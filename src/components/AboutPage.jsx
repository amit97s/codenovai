import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Shield, Rocket, Heart, Cpu, Code2, Sparkles, User, Briefcase, Mail, Phone } from 'lucide-react';
import founderImage from '../assets/founder.png';

export default function AboutPage() {
  const values = [
    {
      icon: Shield,
      title: "Integrity of Craft",
      description: "We write clean, documented, and maintainable code. No shortcutting quality, no bloated libraries. Every pixel and query is architected with intent."
    },
    {
      icon: Rocket,
      title: "Performance First",
      description: "We are obsessed with speed. Page load times, database lookups, transitions—they must all occur under 100ms. Fast software is successful software."
    },
    {
      icon: Heart,
      title: "Human Centered",
      description: "We build layouts that feel intuitive, interactive, and comforting to the user. Technology should adapt to humans, never the other way around."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-[#050811]"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* 1. Cursive Quote Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex flex-col items-center justify-center text-center py-16 md:py-24 mb-20 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)]"
          style={{
            boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
          }}
        >
          {/* Feather Pen Icon Container */}
          <motion.div 
            initial={{ rotate: -15, y: 10, opacity: 0 }}
            animate={{ rotate: 15, y: 0, opacity: 1 }}
            transition={{ 
              repeat: Infinity, 
              repeatType: "reverse", 
              duration: 2.5,
              ease: "easeInOut",
              opacity: { duration: 0.8 }
            }}
            className="w-12 h-12 rounded-full border border-slate-700 bg-slate-800 text-white flex items-center justify-center mb-8 shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05),0_4px_10px_rgba(0,0,0,0.1)]"
          >
            <Feather size={22} strokeWidth={1.8} className="transform rotate-[30deg]" />
          </motion.div>

          {/* Inspirational Cursive Quote */}
          <div className="max-w-3xl px-6 md:px-12">
            <h2 
              className="text-4xl sm:text-6xl text-slate-100 leading-[1.3] select-none font-light mb-6"
              style={{ fontFamily: "'Pinyon Script', cursive" }}
            >
              Do not go where the path may lead, go instead where there is no path and leave a trail.
            </h2>
            
            {/* Signature Underneath */}
            <div className="flex flex-col items-center justify-center space-y-1 mt-6">
              <span className="h-[1px] w-12 bg-slate-800 mb-3" />
              <span className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-500 font-sans">
                Signature of Intent
              </span>
              <span 
                className="text-xl sm:text-2xl text-slate-200 italic select-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Ravi Soni
              </span>
            </div>
          </div>
        </motion.div>

        {/* 2. About Our Company / Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          
          {/* Left Block (7 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 text-left space-y-8"
          >
            <div className="space-y-6">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(255,255,255,0.08)] animate-pulse-glow">
                About Our Company
              </span>
              <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] select-none">
                Elegance In Design, <br />
                Purity In Code
              </h1>
            </div>

            <p className="text-sm font-medium text-slate-400 leading-relaxed">
              CodeNovai Studio is an independent, premium engineering firm dedicated to building digital assets that stand the test of time. We bridge the gap between creative storytelling and hard engineering. We believe software isn't just a functional tool—it is an architectural canvas where aesthetics and logic converge.
            </p>

            <p className="text-sm font-medium text-slate-400 leading-relaxed">
              Whether architecting modular frontend platforms in React and Next.js, scripting high-throughput database networks, or setting up complex cloud operations, we focus on performance, clarity, and structural beauty.
            </p>

            {/* In-depth details/milestones */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-slate-800/85">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Code2 size={16} className="text-white" />
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">Custom Engineering</h4>
                </div>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">
                  We build custom web & mobile apps tailored strictly to your workflow, completely eliminating off-the-shelf bloat.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Sparkles size={16} className="text-white" />
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">Aesthetic Perfection</h4>
                </div>
                <p className="text-xs text-slate-400 font-medium leading-relaxed">
                  Every transition is hand-tuned. Every font weight, layout alignment, and glass effect is carefully balanced for sensory satisfaction.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Block: Stats/Highlights Collage (5 cols) */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col gap-6"
              style={{
                boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
              }}
            >
              <h3 className="text-xs font-black uppercase tracking-wider text-white border-b border-slate-800/80 pb-3 text-left">
                Studio Philosophy
              </h3>
              
              <div className="space-y-6">
                {values.map((val, idx) => {
                  const ValIcon = val.icon;
                  return (
                    <div key={idx} className="flex gap-4 text-left">
                      <div className="w-9 h-9 rounded-xl border border-slate-700 bg-slate-800 text-white flex items-center justify-center flex-shrink-0 shadow-[inset_1px_1px_1.5px_rgba(255,255,255,0.05)]">
                        <ValIcon size={16} strokeWidth={2.2} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{val.title}</h4>
                        <p className="text-[11px] text-slate-400 leading-relaxed mt-1 font-medium">{val.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>

        </div>

        {/* 3. Founder Profile Block */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="p-8 md:p-12 rounded-3xl bg-slate-950 text-white relative overflow-hidden border border-slate-850 shadow-[0_15px_40px_rgba(0,0,0,0.4)]"
        >
          {/* Abstract Grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Column: Avatar/Portrait Mock (4 cols) */}
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-52 h-52 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 group shadow-2xl"
                style={{
                  boxShadow: 'inset 1px 1px 2px rgba(255, 255, 255, 0.05), 0 0 20px rgba(255, 255, 255, 0.05)'
                }}
              >
                <img 
                  src={founderImage} 
                  alt="Ravi Soni"
                  className="w-full h-full object-cover select-none filter contrast-110 brightness-105 saturate-105 transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>
            </div>

            {/* Right Column: Founder Details (8 cols) */}
            <div className="lg:col-span-8 text-left space-y-6">
              <div className="space-y-2">
                <span className="text-[9px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3 py-1 rounded-full select-none w-fit block shadow-[0_0_10px_rgba(255,255,255,0.05)]">
                  Studio Founder
                </span>
                <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-none">
                  Ravi Soni
                </h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  Founder & Principal Architect
                </p>
              </div>

              <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed">
                Ravi Soni founded CodeNovai Studio to serve as an antidote to bloated, over-engineered software systems. Believing that simplicity is the ultimate sophistication, he designs and constructs lightweight, clean-code web architectures. His tech philosophy merges absolute pixel precision, sub-100ms database speed, and intelligent API automations.
              </p>

              {/* Founder quote/signature block */}
              <div className="pl-6 border-l-2 border-white/60 italic text-slate-300 text-xs py-1 leading-relaxed max-w-xl">
                "We don't build software just to solve a checklist of specifications. We shape clean, responsive frameworks that become core assets for our clients."
              </div>

              {/* Contact info grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-900 text-xs font-bold text-slate-500">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <Briefcase size={14} className="text-slate-700" />
                    <span>Product Strategy & Tech Stack Lead</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={14} className="text-slate-700" />
                    <a href="tel:+917050803582" className="hover:text-white">+91 70508 03582</a>
                    <span className="text-[9px] text-slate-600">/</span>
                    <a href="tel:+918227021157" className="hover:text-white">82270 21157</a>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-3">
                    <Mail size={14} className="text-slate-700" />
                    <a href="mailto:ravi.codenovai@gmail.com" className="hover:text-white">ravi.codenovai@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={14} className="text-slate-700" />
                    <a href="mailto:codenovai@codenovai.in" className="hover:text-white">codenovai@codenovai.in</a>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
