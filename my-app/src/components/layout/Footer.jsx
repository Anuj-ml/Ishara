import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const footerRef = useRef(null);

  const links = {
    platform: ['Translation', 'Learning', 'Assessments'],
    for: ['Students', 'Teachers', 'Parents', 'HR'],
    resources: ['About', 'Accessibility', 'Research'],
    legal: ['Privacy', 'Terms'],
  };

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx = gsap.context(() => {
      if (isReduced) return;
      
      gsap.fromTo(".footer-col", 
        { opacity: 0, y: 20 },
        {
          opacity: 1, 
          y: 0, 
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 90%",
          }
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="bg-[#1C1738] pt-20 pb-8 text-white/90">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-20">
          <div className="lg:col-span-2 footer-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#1C1738] font-bold tracking-tighter text-lg shadow-sm">
                I
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                ISHARA
              </span>
            </div>
            <p className="text-white/60 leading-[1.6] max-w-sm text-base">
              AI-powered accessibility for learning, communication and inclusion. Gujarati-first framework.
            </p>
          </div>
          
          <div className="footer-col">
            <h4 className="font-bold text-white mb-6">Platform</h4>
            <ul className="flex flex-col gap-4">
              {links.platform.map(link => (
                <li key={link}><a href="#" className="text-white/60 hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="font-bold text-white mb-6">For</h4>
            <ul className="flex flex-col gap-4">
              {links.for.map(link => (
                <li key={link}><a href="#" className="text-white/60 hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="font-bold text-white mb-6">Resources</h4>
            <ul className="flex flex-col gap-4">
              {links.resources.map(link => (
                <li key={link}><a href="#" className="text-white/60 hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="font-bold text-white mb-6">Legal</h4>
            <ul className="flex flex-col gap-4">
              {links.legal.map(link => (
                <li key={link}><a href="#" className="text-white/60 hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 footer-col">
          <p className="text-sm text-white/50">
            &copy; 2026 Ishara. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-white/50">
            <span>Gujarati First</span>
            <span>•</span>
            <span>Accessibility Focused</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
