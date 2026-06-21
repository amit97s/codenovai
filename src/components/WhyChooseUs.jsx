import React from 'react';
import { motion } from 'framer-motion';
import { Zap, FileCode, TrendingUp, Rocket, Headphones, Handshake } from 'lucide-react';

export default function WhyChooseUs() {
  const reasons = [
    {
      id: 1,
      title: 'Fast Delivery',
      description: 'Efficient workflows and agile development processes help us deliver projects on time without compromising quality.',
      icon: Zap
    },
    {
      id: 2,
      title: 'Clean & Maintainable Code',
      description: 'We write scalable, organized, and maintainable code that makes future updates and enhancements easier.',
      icon: FileCode
    },
    {
      id: 3,
      title: 'SEO Optimized Solutions',
      description: 'Our websites are built with performance, accessibility, and search engine visibility in mind.',
      icon: TrendingUp
    },
    {
      id: 4,
      title: 'Scalable Architecture',
      description: 'We develop systems that can grow with your business and handle increasing users and data efficiently.',
      icon: Rocket
    },
    {
      id: 5,
      title: 'Continuous Support',
      description: 'We provide ongoing maintenance, bug fixes, updates, and technical assistance after project delivery.',
      icon: Headphones
    },
    {
      id: 6,
      title: 'Client-Centric Development',
      description: 'Every solution is tailored to your business goals, ensuring the final product aligns with your vision.',
      icon: Handshake
    }
  ];

  return (
    <section id="why-choose-us" className="relative w-full py-24 md:py-32 overflow-hidden border-t border-slate-800/60 bg-[#050811]">
      
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left space-y-6 mb-16 md:mb-24 max-w-3xl">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(255,255,255,0.08)] animate-pulse-glow">
            Why Choose Us
          </span>
          
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] select-none">
            Delivering More Than <br className="hidden sm:inline" />
            Just Clean Code
          </h2>
          
          <p className="text-sm font-medium text-slate-400 max-w-2xl leading-relaxed">
            We focus on quality, performance, and long-term partnerships to help businesses grow with reliable digital solutions.
          </p>
        </div>

        {/* Why Choose Us Grid (3 columns on desktop, 2 on tablet, 1 on mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {reasons.map((reason, index) => {
            const IconComponent = reason.icon;
            const isEven = index % 2 === 0;
            return (
              <motion.div
                key={reason.id}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 rounded-2xl bg-slate-900/40 backdrop-blur-md border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col items-start text-left gap-5 transition-all duration-300 hover:bg-slate-900/70 hover:shadow-[0_20px_50px_rgba(255,255,255,0.02)] hover:border-white/30"
                style={{
                  boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
                }}
              >
                {/* Icon Wrapper */}
                <div className="w-12 h-12 rounded-xl border border-slate-700 bg-slate-800 text-white flex items-center justify-center shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05)]">
                  <IconComponent size={22} strokeWidth={2.2} />
                </div>

                {/* Details */}
                <div className="space-y-2.5">
                  <h3 className="text-lg font-bold text-white tracking-tight">
                    {reason.title}
                  </h3>
                  <p className="text-xs font-medium text-slate-400 leading-relaxed">
                    {reason.description}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
