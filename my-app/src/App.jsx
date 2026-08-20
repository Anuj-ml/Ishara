import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, useScroll, useSpring } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [currentView, setCurrentView] = useState('landing');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Check for prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Initialize Lenis
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      direction: 'vertical', 
      gestureDirection: 'vertical', 
      smooth: true,
      smoothTouch: false,
      // Disable smooth scroll if user prefers reduced motion
      lerp: prefersReducedMotion ? 1 : 0.1, 
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-ishara-bg overflow-x-hidden selection:bg-ishara-saffron/30 selection:text-ishara-indigo">
      {/* Global Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-ishara-terracotta z-[100] origin-left"
        style={{ scaleX }}
      />
      
      <Navbar onNavigate={(view) => setCurrentView(view)} currentView={currentView} />
      
      {currentView === 'landing' ? (
        <>
          <LandingPage onExplore={() => setCurrentView('dashboard')} />
          <Footer />
        </>
      ) : (
        <Dashboard onBackToHome={() => setCurrentView('landing')} />
      )}
    </div>
  );
}

export default App;

