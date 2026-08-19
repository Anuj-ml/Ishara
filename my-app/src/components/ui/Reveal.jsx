import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export function Reveal({ 
  children, 
  width = "width-full", 
  delay = 0,
  className 
}) {
  const shouldReduceMotion = useReducedMotion();

  const variants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 30 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className={className} style={{ width: width === "width-full" ? "100%" : width, overflow: "hidden" }}>
      <motion.div
        variants={variants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: delay, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
