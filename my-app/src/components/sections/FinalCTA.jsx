import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA({ onExplore }) {
  const containerRef = useRef(null);
  const elementsRef = useRef(null);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx = gsap.context(() => {
      if (isReduced) return;

      gsap.fromTo(elementsRef.current.children, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.15, 
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden bg-[#241D47]">
      {/* Background Decor - Deep warm subtle glow */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid.cta" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid.cta)" />
        </svg>
      </div>
      
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-gradient-to-b from-ishara-terracotta/10 via-ishara-indigo/20 to-transparent blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <div ref={elementsRef}>
          <h2 className="text-[40px] md:text-5xl lg:text-7xl font-bold text-white tracking-[-0.02em] leading-[1.1] mb-8 font-sans">
            A more accessible <br className="hidden md:block"/> way forward.
          </h2>
          <p className="text-xl text-white/80 mb-12 max-w-2xl mx-auto leading-relaxed">
            From learning to communication, Ishara is designed to make inclusion part of everyday life. Join us in breaking language barriers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              variant="secondary" 
              size="lg" 
              className="w-full sm:w-auto bg-ishara-surface text-ishara-ink hover:bg-white text-base cursor-pointer"
              onClick={onExplore}
            >
              Explore Ishara
            </Button>
            <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/20 text-white hover:bg-white/10 hover:text-white text-base">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

