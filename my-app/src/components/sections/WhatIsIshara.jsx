import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../ui/SectionHeading';
import { GraduationCap, Languages, LineChart, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function WhatIsIshara() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const cardRefs = useRef([]);

  const features = [
    {
      icon: <GraduationCap className="w-6 h-6 text-ishara-teal" />,
      title: 'Learn',
      description: 'Gujarati-first accessible learning for students, built around their primary mode of communication.',
      direction: { x: -40, y: 0 }
    },
    {
      icon: <Languages className="w-6 h-6 text-ishara-saffron" />,
      title: 'Translate',
      description: 'Seamless bidirectional translation between Speech/Text and Indian Sign Language.',
      direction: { x: 40, y: 0 }
    },
    {
      icon: <LineChart className="w-6 h-6 text-ishara-terracotta" />,
      title: 'Empower',
      description: 'Teacher-led practice, intelligent assessment and consistent progress tracking.',
      direction: { x: 0, y: 40 }
    },
    {
      icon: <Users className="w-6 h-6 text-ishara-indigo" />,
      title: 'Include',
      description: 'Accessible communication tools bridging the gap for parents and inclusive workplaces.',
      direction: { x: 40, y: 40 }
    }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (isReduced) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
        }
      });

      tl.fromTo(textRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
      );

      // Animate cards based on their designated direction
      features.forEach((feature, index) => {
        tl.fromTo(cardRefs.current[index],
          { opacity: 0, x: feature.direction.x, y: feature.direction.y },
          { opacity: 1, x: 0, y: 0, duration: 0.8, ease: "power3.out" },
          index === 0 ? "-=0.4" : "-=0.6"
        );
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="what-is-ishara" ref={containerRef} className="py-24 bg-ishara-bg relative overflow-hidden">
      {/* Subtle Background Decor */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-ishara-indigo/[0.03] rounded-full blur-[80px]" />
      
      <div className="container mx-auto px-6 max-w-[1200px] relative z-10 flex flex-col lg:flex-row gap-16 items-center">
        
        <div ref={textRef} className="flex-1">
          <SectionHeading 
            title="One platform. Four possibilities."
            subtitle="Ishara isn't just a translation tool. It's a comprehensive ecosystem designed around the people who need it most."
            className="mb-8"
          />
          <p className="text-ishara-muted text-lg mb-8 max-w-lg">
            By unifying learning, translation, and coordination, we remove the friction of moving between multiple disjointed accessibility tools.
          </p>
        </div>
        
        <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
          {features.map((feature, index) => (
            <div 
              key={feature.title} 
              ref={el => cardRefs.current[index] = el}
              className="group h-full bg-ishara-surface hover:bg-white transition-colors duration-300 rounded-2xl p-6 md:p-8 border border-ishara-border shadow-sm hover:shadow-md"
            >
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm border border-ishara-border mb-5 group-hover:scale-105 transition-transform duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-semibold text-ishara-indigo mb-3">
                {feature.title}
              </h4>
              <p className="text-ishara-muted text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
