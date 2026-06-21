import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Target, Compass, Cpu, Maximize, ShieldCheck } from 'lucide-react';

export default function VisionPage() {
  const pillars = [
    {
      icon: Cpu,
      title: "Autonomic Systems",
      description: "We vision a world where software adapts itself. We build intelligent scripts and pipelines that auto-optimize, auto-heal, and automate infrastructure."
    },
    {
      icon: Maximize,
      title: "Boundless Scalability",
      description: "Applications must survive spikes without latency increases. We architect database layers and server logic to grow infinitely and gracefully."
    },
    {
      icon: ShieldCheck,
      title: "Empathetic Privacy",
      description: "Security is not an afterthought. We build JWT networks, strict cross-origin checks, and state protection directly into the core foundation."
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
        
        {/* 1. Page Header / Hero */}
        <motion.div 
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start text-left space-y-6 mb-16 md:mb-20 max-w-3xl"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(255,255,255,0.08)] animate-pulse-glow">
            Our Digital Horizon
          </span>
          
          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] select-none">
            Designing the Digital <br />
            Ecosystems of Tomorrow
          </h1>
          
          <p className="text-sm font-medium text-slate-400 max-w-xl leading-relaxed">
            Software is no longer just a collection of instructions—it is the invisible scaffolding of human efficiency. We design systems that bridge the gap between creative autonomy and absolute functional purity.
          </p>
        </motion.div>

        {/* 2. Mission vs Vision Split Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          
          {/* Mission Card */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 md:p-10 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col items-start text-left gap-6 hover:bg-slate-900/70 hover:border-white/30 transition-all duration-300"
            style={{
              boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
            }}
          >
            <div className="w-12 h-12 rounded-xl border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05),0_4px_10px_rgba(0,0,0,0.1)]">
              <Target size={22} strokeWidth={2} />
            </div>
            
            <div className="space-y-3">
              <h3 className="text-lg font-black uppercase tracking-wider text-white">Our Mission</h3>
              <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed text-left">
                To simplify the interaction between businesses and technology by engineering fast, lightweight, and custom digital products. We work to strip away the accidental complexity of modern software frameworks, providing clean codebases that run at sub-100ms speeds and automate tedious workflows.
              </p>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 md:p-10 rounded-3xl bg-slate-900/40 backdrop-blur-md border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col items-start text-left gap-6 hover:bg-slate-900/70 hover:border-white/30 transition-all duration-300"
            style={{
              boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
            }}
          >
            <div className="w-12 h-12 rounded-xl border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05),0_4px_10px_rgba(0,0,0,0.1)]">
              <Eye size={22} strokeWidth={2} />
            </div>

            <div className="space-y-3">
              <h3 className="text-lg font-black uppercase tracking-wider text-white">Our Vision</h3>
              <p className="text-xs sm:text-sm text-slate-400 font-medium leading-relaxed text-left">
                To become the premier design-and-code engineering studio recognized globally for structural integrity, minimalism, and micro-interaction perfection. We envision a future where companies do not fight their technology tools, but instead operate with high-speed, autonomic web software built on structural aesthetics.
              </p>
            </div>
          </motion.div>

        </div>

        {/* 3. Engineering Pillars */}
        <div className="space-y-12 mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8 }}
            className="text-left space-y-4"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none w-fit block shadow-[0_0_10px_rgba(255,255,255,0.05)]">
              Core Pillars
            </span>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-[1] select-none">
              How We Shape the Horizon
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              const isEven = idx % 2 === 0;
              return (
                <motion.div 
                  key={idx} 
                  initial={{ opacity: 0, y: isEven ? 40 : -40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col items-start text-left gap-4 hover:border-white/20 hover:bg-slate-900/60 transition-all duration-300"
                  style={{
                    boxShadow: 'inset 1px 1px 2px rgba(255, 255, 255, 0.02)'
                  }}
                >
                  <div className="w-10 h-10 rounded-xl border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_1.5px_rgba(255,255,255,0.05)]">
                    <PillarIcon size={18} strokeWidth={2} />
                  </div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-white">{pillar.title}</h4>
                  <p className="text-[11px] sm:text-xs text-slate-400 font-medium leading-relaxed">{pillar.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 4. Vision Quote Block */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="p-8 md:p-12 rounded-3xl bg-slate-950 text-white relative overflow-hidden border border-slate-850 shadow-[0_15px_40px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center text-center"
        >
          {/* Abstract Grid background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
          
          <div className="relative z-10 max-w-2xl flex flex-col items-center space-y-6">
            <div className="w-10 h-10 rounded-xl border border-slate-800 bg-slate-900 text-white flex items-center justify-center shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05)]">
              <Compass size={18} strokeWidth={2.2} />
            </div>
            
            <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight leading-[1.1] max-w-xl text-white select-none">
              Software is the invisible engine of human potential. We write it to set people free.
            </h2>
            
            <div className="w-12 h-[1px] bg-slate-800" />
            
            <p className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-500">
              The CodeNovai Creed
            </p>
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
}
