import React, { useState, useEffect } from 'react'
import Lenis from '@studio-freight/lenis'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import About from './components/About'
import Technologies from './components/Technologies'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import ContactPage from './components/ContactPage'
import AboutPage from './components/AboutPage'
import VisionPage from './components/VisionPage'
import Projects from './components/Projects'
import ProjectDetailPage from './components/ProjectDetailPage'
import CategoryProjectsPage from './components/CategoryProjectsPage'

// Patch pushState so locationchange event is dispatched when pushing state
const originalPushState = window.history.pushState;
window.history.pushState = function(...args) {
  originalPushState.apply(this, args);
  window.dispatchEvent(new Event('locationchange'));
};

export default function App() {
  const [currentRoute, setCurrentRoute] = useState(window.location.pathname);
  const [currentProjectId, setCurrentProjectId] = useState(null);
  const [currentServiceCategory, setCurrentServiceCategory] = useState(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    window.lenis = lenis;

    return () => {
      lenis.destroy();
      window.lenis = null;
    };
  }, []);

  useEffect(() => {
    const handleRouteUpdate = () => {
      const path = window.location.pathname;
      const hash = window.location.hash;

      if (path.startsWith('/projects/')) {
        const projectId = path.substring('/projects/'.length);
        setCurrentRoute('/projects');
        setCurrentProjectId(projectId);
        setCurrentServiceCategory(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else if (path.startsWith('/services/')) {
        const categoryId = path.substring('/services/'.length);
        setCurrentRoute('/services');
        setCurrentServiceCategory(categoryId);
        setCurrentProjectId(null);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setCurrentRoute(path);
        setCurrentProjectId(null);
        setCurrentServiceCategory(null);
        if (path === '/contact' || path === '/about' || path === '/vision') {
          window.scrollTo({ top: 0, behavior: 'instant' });
        } else if (path === '/') {
          if (hash) {
            setTimeout(() => {
              const element = document.getElementById(hash.substring(1));
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }, 100);
          } else {
            window.scrollTo({ top: 0, behavior: 'instant' });
          }
        }
      }
    };

    window.addEventListener('popstate', handleRouteUpdate);
    window.addEventListener('locationchange', handleRouteUpdate);

    // Initial run
    handleRouteUpdate();

    return () => {
      window.removeEventListener('popstate', handleRouteUpdate);
      window.removeEventListener('locationchange', handleRouteUpdate);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050811] text-slate-100 font-sans selection:bg-white/20 selection:text-white antialiased overflow-x-hidden">
      {/* Subtle architectural grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />
      
      <Header currentRoute={currentRoute} />
      
      {currentRoute === '/contact' ? (
        <ContactPage />
      ) : currentRoute === '/about' ? (
        <AboutPage />
      ) : currentRoute === '/vision' ? (
        <VisionPage />
      ) : currentRoute === '/projects' ? (
        <ProjectDetailPage projectId={currentProjectId} />
      ) : currentRoute === '/services' ? (
        <CategoryProjectsPage category={currentServiceCategory} />
      ) : (
        <>
          <Hero />
          <Services />
          <About />
          <Projects />
          <Technologies />
          <WhyChooseUs />
          <Testimonials />
        </>
      )}

      <Footer currentRoute={currentRoute} />
    </div>
  )
}


