import React from 'react';
import { motion } from 'framer-motion';
import { cn } from './Button';

export function GlassCard({ children, className, hover = true, ...props }) {
  return (
    <motion.div
      whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : undefined}
      className={cn("glass-card rounded-2xl p-6 md:p-8", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
