import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionHeading } from '../ui/SectionHeading';

gsap.registerPlugin(ScrollTrigger);

export function Ecosystem() {
  const containerRef = useRef(null);
  const centerNodeRef = useRef(null);
  const pathsRef = useRef([]);
  const nodesRef = useRef([]);

  const nodes = [
    { label: 'Student', desc: 'Accessible learning', cx: 20, cy: 50, color: 'text-ishara-teal', bg: 'bg-ishara-teal' },
    { label: 'Teacher', desc: 'Creation & grading', cx: 50, cy: 20, color: 'text-ishara-saffron', bg: 'bg-ishara-saffron' },
    { label: 'Parent', desc: 'Total Involvement', cx: 80, cy: 50, color: 'text-ishara-terracotta', bg: 'bg-ishara-terracotta' },
    { label: 'Workplace', desc: 'Inclusive HR', cx: 50, cy: 80, color: 'text-ishara-indigo', bg: 'bg-ishara-indigo' }
  ];

  // Map node indexes to the paths drawing from center (50,50) to the node's (cx,cy).
  const getLinePath = (cx, cy) => {
    return `M 50 50 L ${cx} ${cy}`;
  }

  useEffect(() => {
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ctx = gsap.context(() => {
      if (isReduced) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "center 75%",
          end: "bottom 80%",
          scrub: 1, // Smooth scrub
        }
      });

      // 1. Initial State
      gsap.set(pathsRef.current, { strokeDasharray: 100, strokeDashoffset: 100 });
      gsap.set(nodesRef.current, { opacity: 0, scale: 0.8 });
      gsap.set(centerNodeRef.current, { scale: 0.9, opacity: 0 });

      // 2. Animate Center
      tl.to(centerNodeRef.current, { scale: 1, opacity: 1, duration: 2 });

      // 3. Sequentially draw lines and pop nodes
      nodes.forEach((_, i) => {
        // Draw line out
        tl.to(pathsRef.current[i], { strokeDashoffset: 0, duration: 3, ease: "power1.inOut" }, `>-1.5`);
        
        // Pop node in
        tl.to(nodesRef.current[i], { opacity: 1, scale: 1, duration: 1.5, ease: "back.out(1.5)" }, `>-1.0`);
        
        // Pulse center slightly on connection
        tl.to(centerNodeRef.current, { scale: 1.05, duration: 0.5, ease: "power1.inOut", yoyo: true, repeat: 1 }, `<`);
      });

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section id="ecosystem" ref={containerRef} className="py-32 bg-ishara-surface relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-[1200px]">
        
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <SectionHeading 
            title="Built around the people who matter."
            subtitle="Accessibility is a collective effort. Ishara connects all stakeholders in a deaf individual's journey into one unified platform."
            centered
          />
        </div>

        <div className="relative max-w-4xl mx-auto h-[500px] md:h-[600px] flex items-center justify-center">
          
          {/* SVG Connecting Lines Canvas */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-sm" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
             {nodes.map((node, i) => (
                <path 
                  key={i}
                  ref={el => pathsRef.current[i] = el}
                  d={getLinePath(node.cx, node.cy)}
                  fill="none" 
                  stroke="var(--color-ishara-border)" 
                  strokeWidth="0.4" // Responsive thickness via viewbox
                  strokeDasharray="2 3"
                />
             ))}
          </svg>

          {/* Central ISHARA Node */}
          <div 
            ref={centerNodeRef}
            className="absolute z-20 w-28 h-28 md:w-36 md:h-36 rounded-full bg-white shadow-[0_15px_40px_-10px_rgba(48,39,94,0.15)] border border-ishara-border flex flex-col items-center justify-center"
          >
            <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-ishara-indigo text-white flex items-center justify-center font-bold text-xl md:text-2xl mb-1.5 shadow-inner">
              I
            </div>
            <span className="font-bold tracking-tight text-ishara-indigo text-sm md:text-base">ISHARA</span>
          </div>

          {/* Surrounding Nodes */}
          {nodes.map((node, i) => {
            return (
              <div
                key={node.label}
                ref={el => nodesRef.current[i] = el}
                className="absolute z-10 w-32 md:w-44 flex flex-col items-center"
                style={{
                  top: `${node.cy}%`,
                  left: `${node.cx}%`,
                  transform: 'translate(-50%, -50%)'
                }}
              >
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl ${node.bg} text-white shadow-md flex items-center justify-center mb-3 text-xl md:text-2xl font-bold border border-white/20`}>
                  {node.label[0]}
                </div>
                <div className="bg-white/90 backdrop-blur-md px-3 py-2 md:px-5 md:py-3 rounded-xl border border-ishara-border shadow-sm text-center">
                  <h5 className={`font-bold ${node.color} text-sm md:text-base mb-0.5`}>{node.label}</h5>
                  <p className="text-xs text-ishara-muted leading-tight">{node.desc}</p>
                </div>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
