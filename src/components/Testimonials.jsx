import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "Working with CodeNovai was a transformative experience for our brand. They delivered a custom, headless e-commerce storefront in record time, achieving sub-100ms load speeds. The new architecture decoupled our presentation layer, completely eliminating the slowdowns we used to experience during peak sales. Their attention to detail on search engines compliance and payment workflows was outstanding.",
      author: "Rahul Sharma",
      role: "Founder, Nexus E-Commerce"
    },
    {
      id: 2,
      quote: "The cross-platform mobile application developed by CodeNovai has revolutionized our field logistics operations. With thousands of couriers scanning packages daily, we desperately needed a reliable offline-first database sync. CodeNovai built a robust local SQLite solution that handles network handshakes flawlessly. Their team was professional, responsive, and exceeded all our expectations.",
      author: "Aman Gupta",
      role: "Operations Director, Vessel Logistics"
    },
    {
      id: 3,
      quote: "We hired CodeNovai to streamline our supplier onboarding and invoice processing workflows using intelligent document parsing. Their serverless OCR ingestion pipeline has cut down administrative overhead by nearly 80%. What used to take our staff hours of manual entry now happens automatically in seconds. The automated email alerts and audit trails have eliminated processing errors entirely.",
      author: "Priya Verma",
      role: "VP of Operations, Apex ERP"
    },
    {
      id: 4,
      quote: "The digital marketing campaign designed by CodeNovai has redefined our customer acquisition pipeline. By building highly targeted landing pages and linking our offline conversions directly to Meta and Google Algorithms, they cut our customer acquisition costs by 45% within three months. Their data-driven approach to SEO and PPC funnels has generated consistent, qualified inbound leads.",
      author: "Karan Singh",
      role: "VP of Growth, Pulsar Global"
    }
  ];

  const stats = [
    { value: '50+', label: 'Projects Completed' },
    { value: '20+', label: 'Happy Clients' },
    { value: '95%', label: 'Client Satisfaction' }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayRef = useRef(null);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    if (!isHovered) {
      autoPlayRef.current = setInterval(nextTestimonial, 4500);
    }
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [isHovered]);

  return (
    <section id="testimonials" className="relative w-full py-24 md:py-32 overflow-hidden border-t border-slate-800/60 bg-[#050811]">
      
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-6 mb-16 md:mb-20 max-w-3xl mx-auto">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(255,255,255,0.08)] animate-pulse-glow">
            Testimonials
          </span>
          
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] select-none">
            What Our Clients <br />
            Say About Us
          </h2>
          
          <p className="text-sm font-medium text-slate-400 max-w-xl leading-relaxed">
            We believe great results create lasting partnerships. Here's what our clients say about working with us.
          </p>
        </div>

        {/* Stats Row above Testimonials */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-16 md:gap-24 mb-16 max-w-4xl mx-auto py-8 border-y border-slate-800/80"
        >
          {stats.map((stat, i) => (
            <React.Fragment key={stat.label}>
              <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-1">
                <span className="text-4xl font-black text-white tracking-tight leading-none">
                  {stat.value}
                </span>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
              {i < stats.length - 1 && (
                <div className="hidden sm:block h-8 w-[1px] bg-slate-800/80" />
              )}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Testimonials Slider Card Container */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Active Card Frame */}
          <div className="relative min-h-[280px] p-8 md:p-12 rounded-2xl bg-slate-900/40 backdrop-blur-md border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] flex flex-col justify-between"
            style={{
              boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6 flex flex-col justify-between h-full text-left"
              >
                {/* Star Ratings */}
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="#ffffff" className="text-white" />
                  ))}
                </div>

                {/* Quote Text */}
                <blockquote className="text-lg md:text-xl font-medium text-slate-200 italic leading-relaxed">
                  "{testimonials[activeIndex].quote}"
                </blockquote>

                {/* Author Info */}
                <div className="space-y-0.5">
                  <cite className="not-italic text-sm font-black text-white block">
                    {testimonials[activeIndex].author}
                  </cite>
                  <span className="text-[10px] font-black uppercase tracking-wider text-white block">
                    {testimonials[activeIndex].role}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Float Navigation Arrows */}
            <div className="absolute -bottom-8 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 left-0 right-0 sm:-left-6 sm:-right-6 flex justify-center sm:justify-between items-center gap-6 sm:pointer-events-none px-4">
              <button 
                onClick={prevTestimonial}
                className="w-10 h-10 rounded-full border border-slate-800 bg-slate-900/60 hover:bg-white hover:border-white hover:text-slate-950 text-slate-300 flex items-center justify-center shadow-sm cursor-pointer transition-all duration-300 sm:pointer-events-auto hover:scale-105"
              >
                <ChevronLeft size={16} strokeWidth={2.5} />
              </button>
              <button 
                onClick={nextTestimonial}
                className="w-10 h-10 rounded-full border border-slate-800 bg-slate-900/60 hover:bg-white hover:border-white hover:text-slate-950 text-slate-300 flex items-center justify-center shadow-sm cursor-pointer transition-all duration-300 sm:pointer-events-auto hover:scale-105"
              >
                <ChevronRight size={16} strokeWidth={2.5} />
              </button>
            </div>

          </div>

          {/* Pagination dots below slider */}
          <div className="flex justify-center gap-2.5 mt-12 sm:mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`h-2 rounded-full cursor-pointer transition-all duration-300 ${activeIndex === i ? 'w-6 bg-white' : 'w-2 bg-slate-800 hover:bg-slate-700'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

        </motion.div>

      </div>
    </section>
  );
}
