import React from 'react';
import { motion } from 'framer-motion';

export default function Technologies() {
  const orbit1Techs = ['React', 'Next.js', 'TypeScript', 'Node.js'];
  const orbit2Techs = ['PostgreSQL', 'MongoDB', 'Python', 'React Native', 'Flutter', 'CSS3'];
  const orbit3Techs = ['AWS', 'Docker', 'GitHub', 'Figma', 'Zapier', 'Tailwind', 'HTML5', 'Java'];

  const getCoordinates = (radius, index, total) => {
    const angle = (index * 2 * Math.PI) / total;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    return { x, y };
  };

  const renderOrbit = (techs, radius, duration) => {
    return (
      <div 
        className="absolute rounded-full border border-slate-800/80 pointer-events-none"
        style={{
          width: `${radius * 2}px`,
          height: `${radius * 2}px`,
          top: `calc(50% - ${radius}px)`,
          left: `calc(50% - ${radius}px)`,
        }}
      >
        <div
          className="relative w-full h-full animate-orbit-spin"
          style={{
            animationDuration: duration,
          }}
        >
          {techs.map((tech, idx) => {
            const { x, y } = getCoordinates(radius, idx, techs.length);
            return (
              <div
                key={tech}
                className="absolute left-1/2 top-1/2 pointer-events-auto"
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                }}
              >
                {/* Counter-rotation to keep the badge upright */}
                <div
                  className="animate-orbit-spin-reverse bg-slate-950 border border-slate-800 text-slate-300 hover:text-white hover:border-white/40 text-[9px] sm:text-[10px] font-bold px-3 py-1.5 rounded-full whitespace-nowrap shadow-[0_0_15px_rgba(0,0,0,0.8)] cursor-pointer transition-all duration-300"
                  style={{
                    animationDuration: duration,
                  }}
                >
                  {tech}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <section id="technologies" className="relative w-full py-24 md:py-32 overflow-hidden border-t border-slate-800/60 bg-[#050811]">
      {/* Inject custom spin animation directly to guarantee it compiles under Vite */}
      <style>{`
        @keyframes orbit-spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        .animate-orbit-spin {
          animation: orbit-spin 20s linear infinite;
        }
        .animate-orbit-spin-reverse {
          animation: orbit-spin 20s linear infinite reverse;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Heading & Text */}
          <div className="lg:col-span-5 flex flex-col items-start text-left space-y-6">
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(255,255,255,0.08)] animate-pulse-glow">
              Tech Stack
            </span>
            
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white leading-[0.95] select-none">
              Technologies We Use to Build <br />
              Modern Systems
            </h2>
            
            <p className="text-sm font-medium text-slate-400 leading-relaxed">
              We leverage industry-leading technologies and frameworks to build fast, scalable, secure, and high-performance digital products.
            </p>
          </div>

          {/* Right Column: Concentric Orbits */}
          <div className="lg:col-span-7 relative w-full h-[500px] flex items-center justify-center overflow-hidden">
            <div className="relative w-[480px] h-[480px] scale-[0.6] xs:scale-[0.7] sm:scale-85 md:scale-95 lg:scale-100 transition-transform duration-300">
              
              {/* Central Core */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center justify-center bg-slate-900 border border-white/30 text-white w-24 h-24 rounded-full shadow-[0_0_30px_rgba(255,255,255,0.12)] select-none">
                <span className="text-[11px] font-black uppercase tracking-wider text-white">CodeNovai</span>
                <span className="text-[8px] font-black uppercase tracking-[0.2em] text-slate-500">Core Stack</span>
              </div>

              {/* Orbit 1: Inner */}
              {renderOrbit(orbit1Techs, 85, '20s')}

              {/* Orbit 2: Middle */}
              {renderOrbit(orbit2Techs, 150, '35s')}

              {/* Orbit 3: Outer */}
              {renderOrbit(orbit3Techs, 220, '50s')}
              
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
