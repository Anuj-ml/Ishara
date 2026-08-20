import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Button } from '../ui/Button';
import { ArrowRight, Play } from 'lucide-react';
import { IsharaGraphic } from '../illustrations/IsharaGraphic';

gsap.registerPlugin(ScrollTrigger);

export function Hero({ onExplore }) {
  const containerRef = useRef(null);
  
  // Element references for text container
  const textContentRef = useRef(null);
  const graphicContainerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Ensure SVG is responsive and fully loaded
      const visualEl = graphicContainerRef.current;
      const trails = ["#motion-trail-1", "#motion-trail-2", "#motion-trail-3"];
      
      // Calculate stroke lengths robustly
      trails.forEach(selector => {
        const path = document.querySelector(selector);
        if (path) {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length
          });
        }
      });

      // --- A. INITIAL ENTRANCE ---
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Stagger Text Elements safely
      const textElements = textContentRef.current.children;
      tl.fromTo(textElements, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15 }, 
        0
      );

      // 2. Character SVG Entrance
      tl.fromTo(visualEl,
        { opacity: 0, y: 20, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 1.2, ease: "power2.out" },
        0.2
      );

      // 3. Hands entrance (slight delay)
      const hands = document.querySelectorAll("#left-hand, #right-hand");
      if (hands.length) {
         tl.fromTo(hands,
           { opacity: 0, y: 10 },
           { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
           0.4
         );
      }

      // 4. Motion Trails Stroke Reveal
      if (!isReduced) {
        trails.forEach((selector, index) => {
           const path = document.querySelector(selector);
           if (path) {
             tl.to(path, { strokeDashoffset: 0, duration: 1.5 + (index * 0.2), ease: "power2.inOut" }, 0.6 + (index * 0.1));
           }
        });
      }

      // 5. Decorative Accents Stagger
      const accents = document.querySelectorAll("#accent-1, #accent-2, #accent-3");
      if (accents.length) {
         tl.fromTo(accents,
           { opacity: 0, scale: 0.5 },
           { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.5)", stagger: 0.1 },
           1.2
         );
      }

      // --- B. IDLE ANIMATION ---
      if (!isReduced) {
        // Subtle Breathing for Character Body
        const charBody = document.querySelector("#character");
        if (charBody) {
          gsap.to(charBody, {
            y: -8,
            rotation: 0.2, // barely noticeable tilt
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        }

        // Distinct waving movement for hands
        if (hands.length) {
          gsap.to("#right-hand", {
            y: -15,
            x: 10,
            rotation: 12,
            transformOrigin: "bottom right",
            duration: 2.2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
          
          gsap.to("#left-hand", {
            y: -10,
            x: -5,
            rotation: -8,
            transformOrigin: "bottom left",
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
          });
        }

        // Very slow ambient rotation
        const rings = document.querySelector("#ambient-rings");
        if (rings) {
           gsap.to(rings, {
             rotation: 360,
             transformOrigin: "center center",
             duration: 60,
             repeat: -1,
             ease: "none"
           });
        }
      }

      // --- C. SCROLL ANIMATION ---
      if (!isReduced) {
        // Hero Text Parallax
        gsap.to(textContentRef.current, {
          yPercent: -15,
          opacity: 0.3,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          }
        });

        // Ambient Parallax (slower)
        const ambient = document.querySelector("#ambient");
        if (ambient) {
          gsap.to(ambient, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            }
          });
        }

        // Character Parallax (faster)
        const characterGroup = document.querySelector("#character, #left-hand, #right-hand");
        if (characterGroup) {
           gsap.to(characterGroup, {
             yPercent: -5,
             scale: 1.02,
             ease: "none",
             scrollTrigger: {
               trigger: containerRef.current,
               start: "top top",
               end: "bottom top",
               scrub: true,
             }
           });
        }
      }

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative bg-ishara-bg overflow-hidden w-full min-h-[calc(100svh-80px)] flex justify-center pt-24 pb-12 lg:pt-0 lg:pb-0">
      
      <div className="container mx-auto px-6 max-w-[1240px] flex items-center w-full z-10">
        
        {/* RESPONSIVE 2-COLUMN LAYOUT */}
        <div className="w-full flex flex-col lg:grid lg:grid-cols-[minmax(0,0.95fr)_minmax(420px,1.05fr)] items-center gap-12 lg:gap-8">
          
          {/* LEFT: TEXT CONTENT */}
          <div ref={textContentRef} className="w-full text-left order-1 lg:order-1 pt-6 lg:pt-0 pb-10 lg:pb-0 z-20">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-ishara-indigo/5 text-ishara-indigo text-xs font-semibold tracking-wide uppercase mb-6 lg:mb-8 border border-ishara-indigo/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-ishara-indigo opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-ishara-indigo"></span>
              </span>
              Accessibility Priority
            </div>
            
            {/* Headline */}
            <h1 className="text-[clamp(2.8rem,5vw,5.4rem)] leading-[0.98] font-bold tracking-[-0.04em] text-ishara-indigo font-sans mb-6 lg:mb-8 text-balance">
              Every gesture <br />
              deserves to be <br />
              <span className="text-ishara-terracotta">understood.</span>
            </h1>
            
            {/* Description */}
            <p className="text-[clamp(1rem,1.2vw,1.25rem)] text-ishara-muted leading-[1.6] mb-8 lg:mb-10 max-w-lg">
              Ishara connects Gujarati-first language, Indian Sign Language and accessible learning in one thoughtful ecosystem.
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button 
                variant="primary" 
                size="lg" 
                className="w-full sm:w-auto bg-ishara-indigo hover:bg-ishara-indigo/90 cursor-pointer" 
                icon={<ArrowRight size={18} />}
                onClick={onExplore}
              >
                Explore Ishara
              </Button>

              <Button variant="ghost" size="lg" className="w-full sm:w-auto text-ishara-indigo" icon={<Play size={18} />}>
                See How It Works
              </Button>
            </div>
          </div>

          {/* RIGHT: SVG CHARACTER GRAPHIC */}
          <div className="w-full relative order-2 lg:order-2 flex justify-center lg:justify-end">
            <div 
              ref={graphicContainerRef} 
              className="w-full max-w-[680px] w-[clamp(320px,80vw,680px)] lg:w-[clamp(420px,42vw,680px)] aspect-square"
            >
              <IsharaGraphic className="w-full h-full drop-shadow-[0_20px_50px_rgba(48,39,94,0.15)]" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
