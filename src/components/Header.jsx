import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Header({ currentRoute }) {
  const [isServicesHovered, setIsServicesHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);

  const navItems = [
    { name: 'Services', href: '/#services', isMega: true, isActive: currentRoute === '/' && window.location.hash === '#services' },
    { name: 'Vision', href: '/vision', isActive: currentRoute === '/vision' },
    { name: 'About', href: '/about', isActive: currentRoute === '/about' },
    { name: 'Contact', href: '/contact', isActive: currentRoute === '/contact' },
  ];

  const handleNavClick = (e, item) => {
    if (item.href.startsWith('/#')) {
      if (window.location.pathname === '/') {
        e.preventDefault();
        const targetId = item.href.split('#')[1];
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        window.history.pushState(null, '', item.href);
      } else {
        e.preventDefault();
        window.history.pushState(null, '', item.href);
        window.dispatchEvent(new Event('locationchange'));
      }
    } else if (item.href.startsWith('/')) {
      e.preventDefault();
      window.history.pushState(null, '', item.href);
      window.dispatchEvent(new Event('locationchange'));
    }
  };

  const services = [
    { title: 'Web Development', slug: 'web-development' },
    { title: 'Mobile Engineering', slug: 'mobile-engineering' },
    { title: 'Enterprise Software', slug: 'enterprise-software' },
    { title: 'AI & Automation', slug: 'ai-automation' },
    { title: 'Digital Marketing', slug: 'digital-marketing' },
  ];

  const handleServiceClick = (e, slug) => {
    e.preventDefault();
    window.history.pushState(null, '', `/services/${slug}`);
    window.dispatchEvent(new Event('locationchange'));
    setIsServicesHovered(false);
  };

  return (
    <>
      {/* Full-width sticky header container */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-[#050811]/85 border-b border-slate-800/80 backdrop-blur-md select-none w-full"
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-5 flex items-center justify-between">
          {/* Logo on Left */}
          <div 
            onClick={() => { 
              window.history.pushState(null, '', '/');
              window.dispatchEvent(new Event('locationchange'));
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div 
              className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800/60 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-105 group-hover:border-white/40"
              style={{
                boxShadow: 'inset 1px 1px 2px rgba(255, 255, 255, 0.05), 0 0 10px rgba(255, 255, 255, 0.05)'
              }}
            >
              <img 
                src={logoImg} 
                className="h-[165%] w-auto max-w-none object-cover transition-transform duration-500 group-hover:rotate-6"
                style={{
                  objectPosition: '8% 50%'
                }}
                alt="CodeNovai Logo Graphic"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[17px] font-bold tracking-tight text-white leading-tight">
                Code<span className="text-white font-extrabold">Novai</span>
              </span>
              <span className="text-[7px] font-black uppercase tracking-[0.3em] text-slate-500 -mt-0.5">
                innovate. create. scale.
              </span>
            </div>
          </div>

          {/* Navigation Links on Right */}
          <div className="flex items-center gap-4">
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <div
                  key={item.name}
                  className="relative py-2"
                  onMouseEnter={() => {
                    if (item.isMega) setIsServicesHovered(true);
                  }}
                  onMouseLeave={() => {
                    if (item.isMega) setIsServicesHovered(false);
                  }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item)}
                    className={`relative text-[11px] font-black tracking-[0.16em] uppercase transition-colors duration-300 group flex items-center gap-1 ${
                      item.isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>{item.name}</span>
                    {/* Centered expanding hover underline */}
                    <span className={`absolute bottom-0 left-0 w-full h-[2px] bg-white origin-center transition-transform duration-300 ease-out ${
                      item.isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`} />
                  </a>
                </div>
              ))}
            </nav>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 border border-slate-800/80 md:hidden cursor-pointer focus:outline-none text-slate-300 hover:text-white"
              style={{
                boxShadow: 'inset 1px 1px 2px rgba(255, 255, 255, 0.05)'
              }}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X size={16} />
              ) : (
                <Menu size={16} />
              )}
            </button>
          </div>
        </div>

        {/* Mega Menu Dropdown: Full Width Slide Down (Clean Studio Layout) */}
        <AnimatePresence>
          {isServicesHovered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-full left-0 right-0 w-full bg-[#050811] border-b border-slate-850 overflow-hidden"
              style={{
                boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.5)'
              }}
              onMouseEnter={() => setIsServicesHovered(true)}
              onMouseLeave={() => setIsServicesHovered(false)}
            >
              <div className="max-w-6xl mx-auto px-6 sm:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
                
                {/* Left Column: Numbered service items stack (7 cols) */}
                <div className="md:col-span-7 flex flex-col items-start gap-6">
                  <span className="text-[9px] font-black uppercase tracking-[0.25em] text-slate-500">
                    Our Focus
                  </span>
                  <ul className="flex flex-col gap-3.5 w-full">
                    {services.map((service, index) => (
                      <motion.li
                        key={service.title}
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                        className="w-fit"
                      >
                        <a
                          href={`/services/${service.slug}`}
                          onClick={(e) => handleServiceClick(e, service.slug)}
                          className="relative flex items-baseline group py-1 cursor-pointer"
                        >
                          <span className="font-mono text-[9px] text-white/60 mr-4 select-none">
                            0{index + 1}
                          </span>
                          
                          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-200 group-hover:text-white transition-colors duration-300">
                            {service.title}
                          </h1>
                          
                          {/* Expanding white underline on hover */}
                          <span className="absolute bottom-0 left-0 w-full h-[2px] bg-white origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* Right Column: Case Study Preview (5 cols) */}
                <div className="md:col-span-5 p-6 rounded-2xl bg-slate-900/40 border border-slate-800/80 flex flex-col gap-4"
                  style={{
                    boxShadow: 'inset 1px 1px 2px rgba(255, 255, 255, 0.02)'
                  }}
                >
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500">Featured Work</span>
                  <div>
                    <h3 className="text-xs font-black uppercase tracking-wider text-white mb-1">Vessel Architecture</h3>
                    <p className="text-[11px] text-slate-400 font-medium leading-relaxed">
                      Designing and engineering a modular application core and design system for international logistics platforms, supporting millions of active workflows.
                    </p>
                  </div>
                  <a 
                    href="/projects/vessel-logistics-app"
                    onClick={(e) => {
                      e.preventDefault();
                      window.history.pushState(null, '', '/projects/vessel-logistics-app');
                      window.dispatchEvent(new Event('locationchange'));
                      setIsServicesHovered(false);
                    }}
                    className="text-[10px] font-bold text-white hover:text-slate-200 transition-colors duration-200 flex items-center gap-1 mt-1 cursor-pointer w-fit"
                  >
                    <span>Read Case Study</span>
                    <ArrowUpRight size={11} className="text-white/60" />
                  </a>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* Mobile Drawer (Slide Down) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-20 left-0 right-0 z-45 bg-[#050811] border-b border-slate-800/80 w-full md:hidden overflow-hidden"
            style={{
              boxShadow: '0 20px 40px -10px rgba(0, 0, 0, 0.8)'
            }}
          >
            <div className="p-6 flex flex-col gap-4">
              <ul className="flex flex-col gap-2">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="flex flex-col gap-1">
                      <a
                        href={item.href}
                        onClick={(e) => {
                          if (item.isMega) {
                            e.preventDefault();
                            setIsMobileServicesOpen(!isMobileServicesOpen);
                          } else {
                            setIsMobileMenuOpen(false);
                            handleNavClick(e, item);
                          }
                        }}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl border text-[11px] font-black uppercase tracking-[0.16em] transition-all duration-300 ${
                          item.isActive
                            ? 'bg-slate-900/40 border-white/20 text-white font-black'
                            : 'bg-slate-900/40 border-slate-800/80 text-slate-350 hover:text-white hover:bg-slate-900/80'
                        }`}
                      >
                        <span>{item.name}</span>
                        {item.isMega ? (
                          <span className="text-[10px] text-slate-500">{isMobileServicesOpen ? '▲' : '▼'}</span>
                        ) : (
                          <ArrowUpRight size={12} className={item.isActive ? 'text-white' : 'text-slate-500'} />
                        )}
                      </a>
                      {item.isMega && isMobileServicesOpen && (
                        <div className="pl-4 pr-2 py-2 flex flex-col gap-2 border-l border-slate-800 ml-4 mt-1">
                          {services.map((service) => (
                            <a
                              key={service.slug}
                              href={`/services/${service.slug}`}
                              onClick={(e) => {
                                setIsMobileMenuOpen(false);
                                setIsMobileServicesOpen(false);
                                handleServiceClick(e, service.slug);
                              }}
                              className="px-3 py-2 text-[10px] font-bold tracking-wider uppercase text-slate-400 hover:text-white transition-colors"
                            >
                              {service.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
