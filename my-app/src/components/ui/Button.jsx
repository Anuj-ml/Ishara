import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { motion } from 'framer-motion';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  icon,
  ...props 
}) {
  const baseClasses = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full focus:outline-none focus:ring-2 focus:ring-ishara-indigo focus:ring-offset-2";
  
  const variants = {
    primary: "bg-ishara-indigo text-white hover:bg-ishara-indigo/90 shadow-sm",
    secondary: "bg-ishara-saffron text-ishara-ink hover:bg-ishara-saffron/90 shadow-sm",
    outline: "border border-ishara-indigo text-ishara-indigo hover:bg-ishara-indigo/5 bg-transparent",
    ghost: "text-ishara-muted hover:text-ishara-indigo hover:bg-ishara-indigo/5 bg-transparent",
  };

  const sizes = {
    sm: "text-sm px-4 py-2",
    md: "text-base px-6 py-3",
    lg: "text-lg px-8 py-4",
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(baseClasses, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
      {icon && <span className="ml-2 group-hover:translate-x-1 transition-transform">{icon}</span>}
    </motion.button>
  );
}
