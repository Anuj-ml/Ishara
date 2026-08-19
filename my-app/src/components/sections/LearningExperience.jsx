import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { PlayCircle, CheckCircle2, BookOpen } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function LearningExperience() {
  const containerRef = useRef(null);
  const mockupRef = useRef(null);
  const mockupInnerElems = useRef([]);
  const textContentRef = useRef(null);
  const listItemsRef = useRef([]);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx = gsap.context(() => {
      if (isReduced) return;

      // Parallax text content
      gsap.to(textContentRef.current, {
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });

      // Mockup Reveal Timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      });

      tl.fromTo(mockupRef.current,
        { opacity: 0, y: 60, scale: 0.94, boxShadow: "0 0 0 rgba(0,0,0,0)" },
        { opacity: 1, y: 0, scale: 1, boxShadow: "0 25px 50px -12px rgba(48,39,94,0.15)", duration: 1.0, ease: "power3.out" }
      );

      tl.fromTo(mockupInnerElems.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" },
        "-=0.4"
      );

      // Text Area Reveal Timeline
      const tlText = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 65%",
        }
      });

      tlText.fromTo(textContentRef.current.children[0],
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 0.8, ease: "power3.out" }
      );
      
      tlText.fromTo(listItemsRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.6, stagger: 0.15, ease: "power2.out" },
        "-=0.4"
      );
      
      tlText.fromTo(textContentRef.current.children[2],
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.6, ease: "power2.out" },
        "-=0.2"
      );

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section id="learning" ref={containerRef} className="py-32 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-ishara-teal/5 rounded-full blur-[80px] -mr-[200px] -mt-[100px]" />
      
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="flex-1 w-full order-2 lg:order-1 pt-10 lg:pt-0 relative z-10">
            {/* Visual Mockup Container */}
            <div 
              ref={mockupRef}
              className="relative mx-auto max-w-lg rounded-2xl bg-ishara-surface border border-ishara-border/60 overflow-hidden transform-gpu"
            >
              {/* Mockup Header */}
              <div className="h-12 border-b border-ishara-border bg-ishara-bg/50 flex items-center px-4 justify-between">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="text-xs font-medium text-ishara-muted">Ishara Learning</div>
                <div className="w-10"></div>
              </div>

              {/* Mockup Body */}
              <div className="p-6">
                <div ref={el => mockupInnerElems.current[0] = el} className="flex items-center justify-between mb-6">
                  <div>
                    <div className="text-xs font-bold text-ishara-saffron mb-1 tracking-wider uppercase">Mathematics</div>
                    <h4 className="font-bold text-lg text-ishara-ink">Fractions</h4>
                  </div>
                  <div className="text-xs bg-ishara-teal/10 text-ishara-teal font-medium px-3 py-1 rounded-full border border-ishara-teal/20">
                    Lesson 4 of 12
                  </div>
                </div>

                {/* Video/Sign Area */}
                <div ref={el => mockupInnerElems.current[1] = el} className="w-full aspect-video rounded-xl bg-gradient-to-br from-ishara-indigo/5 to-transparent border border-ishara-border flex items-center justify-center mb-6 relative overflow-hidden group cursor-pointer text-ishara-indigo/40 hover:text-ishara-indigo/60 transition-colors shadow-inner">
                  <PlayCircle size={48} className="absolute z-10 text-ishara-indigo/80 group-hover:scale-110 transition-transform duration-300" />
                  
                  {/* Abstract sign representation */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-40">
                     <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="animate-[spin_20s_linear_infinite]">
                        <path d="M14.5 13.5L18 10M18 10L14.5 6.5M18 10H8" />
                        <path d="M9.5 10.5L6 14M6 14L9.5 17.5M6 14H16" />
                     </svg>
                  </div>
                </div>

                {/* Progress Controls */}
                <div ref={el => mockupInnerElems.current[2] = el} className="flex items-center gap-4">
                  <button className="flex-1 flex flex-col items-center justify-center p-3 rounded-xl border border-ishara-indigo/20 bg-cover bg-ishara-indigo/5 text-ishara-indigo transition-colors hover:bg-ishara-indigo/10 shadow-sm">
                    <BookOpen size={20} className="mb-2" />
                    <span className="text-xs font-semibold">Learn</span>
                  </button>
                  <button className="flex-1 flex flex-col items-center justify-center p-3 rounded-xl border border-ishara-border bg-white text-ishara-muted transition-colors hover:border-ishara-border/80 hover:bg-ishara-bg shadow-sm">
                    <PlayCircle size={20} className="mb-2" />
                    <span className="text-xs font-semibold">Practice</span>
                  </button>
                  <button className="flex-1 flex flex-col items-center justify-center p-3 rounded-xl border border-ishara-border bg-white text-ishara-muted transition-colors hover:border-ishara-border/80 hover:bg-ishara-bg shadow-sm">
                    <CheckCircle2 size={20} className="mb-2" />
                    <span className="text-xs font-semibold">Assess</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div ref={textContentRef} className="flex-1 order-1 lg:order-2">
            <div>
              <SectionHeading 
                title="Learn. Practice. Understand."
                subtitle="A learning environment that puts accessibility first, moving beyond text-based instruction to visual native communication."
                className="mb-8"
              />
            </div>
            
            <ul className="space-y-5 mb-10">
              {[
                'Bilingual education supporting both ISL and regional languages.',
                'Interactive practice modules with visually-led instruction.',
                'Teacher dashboards to assign, monitor, and support student journeys.'
              ].map((item, i) => (
                <li 
                  key={i}
                  ref={el => listItemsRef.current[i] = el}
                  className="flex items-start gap-4 text-ishara-muted"
                >
                  <CheckCircle2 className="w-6 h-6 text-ishara-teal shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-[17px]">{item}</span>
                </li>
              ))}
            </ul>

            <div>
              <Button variant="outline" className="border-ishara-indigo/30 hover:bg-ishara-indigo hover:text-white transition-colors duration-300">
                View Learning Modules
              </Button>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
