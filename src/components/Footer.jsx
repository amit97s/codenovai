import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Instagram, Twitter, Github, ArrowUpRight } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Footer({ currentRoute }) {
  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Services', href: '/#services' },
    { name: 'Projects', href: '/#projects' },
    { name: 'Contact', href: '/contact' }
  ];

  const services = [
    { name: 'Web Development', href: '/services/web-development' },
    { name: 'Mobile Engineering', href: '/services/mobile-engineering' },
    { name: 'Enterprise Software', href: '/services/enterprise-software' },
    { name: 'AI & Automation', href: '/services/ai-automation' },
    { name: 'Digital Marketing', href: '/services/digital-marketing' }
  ];

  const handleFooterLinkClick = (e, href) => {
    if (href.startsWith('/#')) {
      if (window.location.pathname === '/') {
        e.preventDefault();
        const targetId = href.split('#')[1];
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        window.history.pushState(null, '', href);
      } else {
        e.preventDefault();
        window.history.pushState(null, '', href);
        window.dispatchEvent(new Event('locationchange'));
      }
    } else if (href.startsWith('/')) {
      e.preventDefault();
      window.history.pushState(null, '', href);
      window.dispatchEvent(new Event('locationchange'));
    }
  };

  const socialLinks = [
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Github, href: 'https://github.com', label: 'GitHub' }
  ];

  return (
    <footer className="relative w-full overflow-hidden bg-[#050811] text-slate-400 border-t border-slate-800/80">
      
      {/* 1. Footer CTA (Banner right above footer columns) */}
      {currentRoute !== '/contact' && (
        <div className="relative w-full border-b border-slate-800/80 bg-gradient-to-r from-[#050811] via-slate-950 to-[#050811] py-20 md:py-28 overflow-hidden">
          
          {/* Subtle grid lines background for CTA */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />
          
          <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="flex flex-col items-start text-left space-y-4 max-w-2xl">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(255,255,255,0.08)]">
                Get Started
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-[1.05]">
                Ready to transform your ideas <br className="hidden sm:inline" />
                into digital products?
              </h2>
            </div>
            
            <a 
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState(null, '', '/contact');
                window.dispatchEvent(new Event('locationchange'));
              }}
              className="group whitespace-nowrap bg-white hover:bg-slate-200 text-slate-950 text-xs font-black uppercase tracking-[0.2em] px-8 py-5 rounded-xl border border-white/25 transition-all duration-300 flex items-center gap-2.5 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:scale-105"
            >
              <span>Get Started Today</span>
              <ArrowUpRight size={15} strokeWidth={2.5} />
            </a>
          </div>
        </div>
      )}

      {/* 2. Main Footer Columns */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Column 1: Brand Info (Takes 4 cols on desktop) */}
          <div className="lg:col-span-4 flex flex-col items-start text-left space-y-6">
            <div 
              onClick={() => { 
                window.history.pushState(null, '', '/');
                window.dispatchEvent(new Event('locationchange'));
              }}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div 
                className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center overflow-hidden transition-all duration-300 group-hover:scale-105"
                style={{
                  boxShadow: 'inset 1px 1px 2px rgba(255, 255, 255, 0.05)'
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
                <span className="text-[7px] font-black uppercase tracking-[0.25em] text-slate-500 -mt-0.5">
                  innovate. create. scale.
                </span>
              </div>
            </div>
            
            <p className="text-xs font-medium text-slate-500 leading-relaxed max-w-sm">
              Building modern websites, mobile applications, and automation solutions that help businesses grow digitally under the CodeNovai standards.
            </p>

            {/* Social Icons inside Brand Column */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => {
                const SocialIcon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-white/25 text-slate-500 hover:text-white flex items-center justify-center transition-all duration-300"
                    aria-label={social.label}
                  >
                    <SocialIcon size={14} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links (Takes 2 cols on desktop) */}
          <div className="lg:col-span-2 flex flex-col items-start text-left space-y-5">
            <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-350">
              Quick Links
            </h4>
            <ul className="flex flex-col space-y-3.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a 
                    href={link.href}
                    onClick={(e) => handleFooterLinkClick(e, link.href)}
                    className="text-xs font-bold text-slate-500 hover:text-white transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services (Takes 2 cols on desktop) */}
          <div className="lg:col-span-2 flex flex-col items-start text-left space-y-5">
            <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-350">
              Services
            </h4>
            <ul className="flex flex-col space-y-3.5">
              {services.map((service) => (
                <li key={service.name}>
                  <a 
                    href={service.href}
                    onClick={(e) => handleFooterLinkClick(e, service.href)}
                    className="text-xs font-bold text-slate-500 hover:text-white transition-colors duration-200"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info (Takes 2 cols on desktop) */}
          <div className="lg:col-span-2 flex flex-col items-start text-left space-y-5">
            <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-350">
              Contact Info
            </h4>
            <ul className="flex flex-col space-y-4">
              <li className="flex flex-col gap-1.5 text-xs font-bold text-slate-500">
                <div className="flex items-center gap-3">
                  <Mail size={14} className="text-slate-600" />
                  <a href="mailto:codenovai@codenovai.in" className="hover:text-white transition-colors">codenovai@codenovai.in</a>
                </div>
                <div className="flex items-center gap-3 pl-[26px]">
                  <a href="mailto:ravi.codenovai@gmail.com" className="hover:text-white transition-colors text-[11px] text-slate-600">ravi.codenovai@gmail.com</a>
                </div>
              </li>
              <li className="flex flex-col gap-1.5 text-xs font-bold text-slate-500">
                <div className="flex items-center gap-3">
                  <Phone size={14} className="text-slate-600" />
                  <a href="tel:+917050803582" className="hover:text-white transition-colors">+91 70508 03582</a>
                </div>
                <div className="flex items-center gap-3 pl-[26px]">
                  <a href="tel:+918227021157" className="hover:text-white transition-colors text-[11px] text-slate-600">+91 82270 21157</a>
                </div>
              </li>
              <li className="flex items-start gap-3 text-xs font-bold text-slate-500">
                <MapPin size={14} className="text-slate-600 mt-0.5" />
                <span>Sector 62, Noida, UP, India</span>
              </li>
            </ul>
          </div>

          {/* Column 5: Newsletter (Takes 2 cols on desktop) */}
          <div className="lg:col-span-2 flex flex-col items-start text-left space-y-5 w-full">
            <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-350">
              Newsletter
            </h4>
            <p className="text-xs font-medium text-slate-500 leading-relaxed">
              Stay updated with our latest insights.
            </p>
            
            {/* Input field + Subscribe CTA */}
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-2.5 w-full">
              <input 
                type="email" 
                placeholder="Enter Email"
                className="w-full px-4 py-3 rounded-lg bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-white/20 transition-colors"
                required
              />
              <button 
                type="submit"
                className="w-full py-3 bg-slate-950 hover:bg-white hover:text-slate-950 border border-slate-800 hover:border-white/20 text-slate-350 text-[10px] font-black uppercase tracking-[0.2em] rounded-lg transition-all duration-300 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* 3. Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 mt-20 border-t border-slate-800/80 text-[11px] font-bold text-slate-500">
          <span>
            © 2026 CodeNovai. All Rights Reserved.
          </span>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-white transition-colors">Terms & Conditions</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
