import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../ui/SectionHeading';
import { BookOpen, Home, Briefcase } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Problem() {
  const containerRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  const problems = [
    {
      icon: <BookOpen className="w-8 h-8 text-ishara-saffron icon-element transition-transform duration-300" />,
      title: 'Education',
      description: 'Learning should be accessible in the student\'s language. Too often, language boundaries lock deaf students out of critical knowledge.',
    },
    {
      icon: <Home className="w-8 h-8 text-ishara-teal icon-element transition-transform duration-300" />,
      title: 'Home',
      description: 'Parents should be able to participate fully in a child\'s development. Caregiver communication is vital but frequently challenged.',
    },
    {
      icon: <Briefcase className="w-8 h-8 text-ishara-indigo icon-element transition-transform duration-300" />,
      title: 'Workplace',
      description: 'Communication shouldn\'t become a barrier to opportunity. Professional environments struggle with seamless integration.',
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isReduced) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });

      tl.fromTo(headingRef.current, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      ).fromTo(cardsRef.current, 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "back.out(1.2)" }, 
        "-=0.4"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="py-24 bg-ishara-surface relative">
      <div className="container mx-auto px-6 max-w-[1200px]">
        
        <div ref={headingRef}>
          <SectionHeading 
            title="Accessibility shouldn't stop at the classroom door."
            subtitle="The gap between sign language and spoken language creates artificial isolation across all facets of life."
            centered
            className="mb-20"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative z-10">
          {/* Decorative Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[100px] left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-ishara-border to-transparent -z-10" />

          {problems.map((problem, index) => (
            <div 
              key={problem.title} 
              ref={el => cardsRef.current[index] = el}
              className="group h-full flex flex-col items-center text-center bg-ishara-bg rounded-2xl p-8 border border-ishara-border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-[6px]"
            >
              <div className="w-16 h-16 mb-6 rounded-2xl bg-white flex items-center justify-center border border-ishara-border/80 group-hover:border-ishara-border transition-colors">
                {/* We scale the icon in CSS via group-hover in Tailwind, using .icon-element mapped above */}
                <div className="group-hover:scale-105 transition-transform duration-300">
                  {problem.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-ishara-indigo mb-4">
                {problem.title}
              </h3>
              <p className="text-ishara-muted leading-relaxed">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
