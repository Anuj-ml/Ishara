import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export function HowItWorks() {
  const containerRef = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const progressLineRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    { num: '01', title: 'Gujarati / Text', desc: 'Input in regional spoken or written language.' },
    { num: '02', title: 'Language AI', desc: 'Contextual natural language processing.' },
    { num: '03', title: 'ISL Gloss Layer', desc: 'Structural translation to sign language grammar.' },
    { num: '04', title: 'Sign Engine', desc: 'Gesture mapping and motion synthesis.' },
    { num: '05', title: 'ISL Sign Output', desc: 'Clear, accurate visual sign representation.' }
  ];
  
  const stepRefs = useRef([]);

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx = gsap.context(() => {
      
      // Pinning the section
      if (!isReduced) {
        ScrollTrigger.create({
          trigger: containerRef.current,
          pin: pinRef.current,
          start: "center center",
          end: "+=2000",
          scrub: true,
          onUpdate: (self) => {
            // Update active step based on progress
            const progress = self.progress;
            // 5 steps = indices 0 to 4
            const stepIndex = Math.min(
              4, 
              Math.max(0, Math.floor(progress * 5))
            );
            setActiveStep(stepIndex);
            
            // Draw progress line
            gsap.to(progressLineRef.current, { 
              scaleX: progress, 
              duration: 0.1, 
              ease: "none" 
            });
            
            // Mobile (vertical) progress line
            gsap.to(".mobile-progress-line", { 
              scaleY: progress, 
              duration: 0.1, 
              ease: "none" 
            });
          }
        });
      }
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section id="how-it-works" ref={containerRef} className="bg-ishara-surface relative w-full pt-20 pb-[50vh] md:pb-[100vh]">
      <div ref={pinRef} className="w-full relative bg-ishara-surface flex flex-col justify-center h-screen">
        <div className="container mx-auto px-6 max-w-[1240px]">
          
          <div className="mb-20 text-center">
            <SectionHeading 
              title="From language to understanding."
              subtitle="The proposed architecture bridges the gap between spoken Gujarati and Indian Sign Language."
              centered
            />
          </div>

          {/* Desktop Horizontal Timeline */}
          <div className="hidden lg:block relative max-w-5xl mx-auto">
            {/* Base track */}
            <div ref={trackRef} className="absolute top-[28px] left-0 right-0 h-1 bg-ishara-border rounded-full" />
            
            {/* Animated progress track */}
            <div 
              ref={progressLineRef} 
              className="absolute top-[28px] left-0 right-0 h-1 bg-ishara-indigo rounded-full origin-left transform scale-x-0" 
            />

            <div className="flex justify-between relative z-10">
              {steps.map((step, index) => {
                const isActive = index <= activeStep;
                const isCurrent = index === activeStep;
                
                return (
                  <div 
                    key={step.num} 
                    ref={el => stepRefs.current[index] = el}
                    className="flex flex-col items-center flex-1 transition-all duration-500 ease-out"
                    style={{
                      opacity: isCurrent ? 1 : (isActive ? 0.6 : 0.3),
                      transform: isCurrent ? 'scale(1.05)' : 'scale(1)'
                    }}
                  >
                    <div 
                      className={`w-[60px] h-[60px] rounded-full border-4 flex items-center justify-center font-bold text-xl mb-6 shadow-sm transition-colors duration-500`}
                      style={{
                        backgroundColor: isActive ? 'var(--color-ishara-surface)' : 'white',
                        borderColor: isActive ? 'var(--color-ishara-indigo)' : 'var(--color-ishara-border)',
                        color: isActive ? 'var(--color-ishara-indigo)' : 'var(--color-ishara-muted)'
                      }}
                    >
                      {step.num}
                    </div>
                    <div className="text-center px-4 w-[180px]">
                      <h5 
                        className="font-semibold text-base mb-2 transition-colors duration-500"
                        style={{ color: isCurrent ? 'var(--color-ishara-indigo)' : 'var(--color-ishara-ink)' }}
                      >
                        {step.title}
                      </h5>
                      <p className={`text-sm text-ishara-muted transition-opacity duration-500 ${isCurrent ? 'opacity-100' : 'opacity-0'}`}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tablet & Mobile Vertical Timeline */}
          <div className="lg:hidden flex flex-col gap-10 relative pl-8 max-w-sm mx-auto">
            {/* Base vertical track */}
            <div className="absolute top-0 bottom-0 left-[29px] w-1 bg-ishara-border rounded-full" />
            
            {/* Animated vertical track */}
            <div 
              className="mobile-progress-line absolute top-0 bottom-0 left-[29px] w-1 bg-ishara-indigo rounded-full origin-top transform scale-y-0" 
            />
            
            {steps.map((step, index) => {
               const isActive = index <= activeStep;
               const isCurrent = index === activeStep;

               return (
                 <div 
                   key={step.num} 
                   className="relative z-10 flex gap-6 items-start transition-all duration-500"
                   style={{
                     opacity: isCurrent ? 1 : (isActive ? 0.6 : 0.3),
                     transform: isCurrent ? 'scale(1.05) translateX(10px)' : 'scale(1)'
                   }}
                 >
                   <div 
                     className="w-[60px] h-[60px] rounded-full border-4 flex items-center justify-center font-bold text-xl shrink-0 transition-colors duration-500"
                     style={{
                        backgroundColor: 'var(--color-ishara-surface)',
                        borderColor: isActive ? 'var(--color-ishara-indigo)' : 'var(--color-ishara-border)',
                        color: isActive ? 'var(--color-ishara-indigo)' : 'var(--color-ishara-muted)'
                     }}
                   >
                      {step.num}
                   </div>
                   <div className="pt-2">
                     <h5 
                       className="font-semibold text-lg mb-1 transition-colors duration-500"
                       style={{ color: isCurrent ? 'var(--color-ishara-indigo)' : 'var(--color-ishara-ink)' }}
                     >
                       {step.title}
                     </h5>
                     <p className={`text-sm text-ishara-muted transition-all duration-500 ${isCurrent ? 'max-h-24 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                       {step.desc}
                     </p>
                   </div>
                 </div>
               );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
