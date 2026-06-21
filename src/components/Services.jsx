import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Smartphone, Cpu, ShieldCheck, Check, ArrowRight, Megaphone } from 'lucide-react';

export default function Services() {
  const servicesList = [
    {
      id: 1,
      title: 'Web Development',
      slug: 'web-development',
      description: 'We build fast, responsive, and scalable websites that help businesses establish a strong online presence and generate more leads.',
      features: [
        'Responsive Design',
        'Custom Websites',
        'Landing Pages',
        'E-commerce Development',
        'CMS Integration',
        'SEO Friendly Code'
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'MongoDB'],
      icon: Code2,
      colSpan: 'lg:col-span-2'
    },
    {
      id: 2,
      title: 'Mobile Engineering',
      slug: 'mobile-engineering',
      description: 'We create modern mobile applications that provide seamless experiences across Android and iOS platforms.',
      features: [
        'Cross-platform Apps',
        'Android Development',
        'iOS Development',
        'API Integration',
        'Real-time Features',
        'Push Notifications'
      ],
      technologies: ['React Native', 'Flutter', 'Firebase', 'Node.js'],
      icon: Smartphone,
      colSpan: 'lg:col-span-2'
    },
    {
      id: 3,
      title: 'Enterprise Software',
      slug: 'enterprise-software',
      description: 'Design robust software architectures that streamline business processes and manage heavy datasets safely.',
      features: [
        'Custom ERP Portals',
        'Database Optimization',
        'Secure Document Control',
        'Multi-Tenant Architectures',
        'Role-Based Controls',
        'Compliance Checklists'
      ],
      technologies: ['Java', 'Spring Boot', 'PostgreSQL', 'Go', 'Docker'],
      icon: ShieldCheck,
      colSpan: 'lg:col-span-2'
    },
    {
      id: 4,
      title: 'AI & Automation',
      slug: 'ai-automation',
      description: 'Automate repetitive tasks and integrate intelligent AI routines to improve efficiency and eliminate human errors.',
      features: [
        'CRM/Email Automation',
        'LLM & Chatbot Agents',
        'Serverless Pipelines',
        'OCR Data Parsing',
        'Workflow Automations',
        'Real-Time Telemetry'
      ],
      technologies: ['Python', 'FastAPI', 'LangChain', 'OpenAI API', 'AWS Lambda'],
      icon: Cpu,
      colSpan: 'lg:col-span-3'
    },
    {
      id: 5,
      title: 'Digital Marketing',
      slug: 'digital-marketing',
      description: 'We drive growth and build brand authority through data-backed marketing strategies, SEO optimization, and targeted campaigns.',
      features: [
        'Search Engine Optimization',
        'Pay-Per-Click Campaigns',
        'Social Media Management',
        'Content & Copywriting',
        'Email Marketing Funnels',
        'Conversion Rate Optimization'
      ],
      technologies: ['Google Analytics', 'SEMrush', 'Meta Ads', 'Email Automation'],
      icon: Megaphone,
      colSpan: 'lg:col-span-3'
    }
  ];

  const handleLearnMore = (e, slug) => {
    e.preventDefault();
    window.history.pushState(null, '', `/services/${slug}`);
    window.dispatchEvent(new Event('locationchange'));
  };

  return (
    <section id="services" className="relative w-full py-24 md:py-32 overflow-hidden border-t border-slate-800/60 bg-[#050811]">
      
      {/* Container matching header and hero */}
      <div className="max-w-6xl mx-auto px-6 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left space-y-6 mb-16 md:mb-24 max-w-3xl">
          <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white bg-slate-900/40 border border-white/20 px-3.5 py-1.5 rounded-full select-none shadow-[0_0_15px_rgba(255,255,255,0.08)]">
            Our Services
          </span>
          
          <h2 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] select-none">
            Transforming Ideas Into <br className="hidden sm:inline" />
            Websites, Apps & AI Solutions
          </h2>
          
          <p className="text-sm font-medium text-slate-400 max-w-2xl leading-relaxed">
            We help startups and businesses build powerful digital products through modern web development, mobile applications, intelligent automation, and user-focused design solutions.
          </p>
        </div>

        {/* Services Grid (6 columns grid on desktop, 1 column on mobile/tablet) */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 md:gap-8">
          {servicesList.map((service, index) => {
            const IconComponent = service.icon;
            const isEven = index % 2 === 0;
            
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: isEven ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.8, delay: (index % 2) * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col justify-between p-8 rounded-2xl bg-slate-900/40 backdrop-blur-md border border-slate-800/80 shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:bg-slate-900/70 hover:shadow-[0_20px_50px_rgba(255,255,255,0.02)] hover:border-white/30 ${service.colSpan}`}
                style={{
                  boxShadow: 'inset 1px 1px 3px rgba(255, 255, 255, 0.02)'
                }}
              >
                {/* Upper Card Content */}
                <div className="space-y-6">
                  
                  {/* Unified Studio-style Icon Wrapper */}
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center border border-slate-700 bg-slate-800 text-white shadow-[inset_1px_1px_2px_rgba(255,255,255,0.05),0_0_10px_rgba(255,255,255,0.05)]">
                    <IconComponent size={22} strokeWidth={2.2} />
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2.5">
                    <h3 className="text-xl font-bold tracking-tight text-white">
                      {service.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-400 leading-relaxed text-left">
                      {service.description}
                    </p>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 pt-2">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 text-left block">Included Features</span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-[11px] font-bold text-slate-300">
                          <div className="w-4 h-4 rounded-md border border-slate-800 bg-slate-950 text-white flex items-center justify-center shadow-[inset_1px_1px_1.5px_rgba(255,255,255,0.02)]">
                            <Check size={9} strokeWidth={3} />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

                {/* Lower Card Content */}
                <div className="space-y-6 pt-8 mt-6 border-t border-slate-800/80">
                  
                  {/* Tech Stack Badges */}
                  <div className="space-y-2.5">
                    <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 text-left block">
                      Core Technologies
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-bold px-3 py-1 rounded-lg border border-slate-800 bg-slate-950 text-slate-400 tracking-tight"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button 
                    onClick={(e) => handleLearnMore(e, service.slug)}
                    className="group w-full py-3.5 px-4 rounded-xl border border-slate-800 bg-slate-950 text-slate-300 text-xs font-black uppercase tracking-[0.2em] flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer hover:border-white/50 hover:bg-slate-900 hover:text-white"
                  >
                    <span>Learn More</span>
                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </button>

                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
