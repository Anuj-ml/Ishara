import React from 'react';
import { cn } from './Button';

export function SectionHeading({ 
  title, 
  subtitle, 
  centered = false,
  className 
}) {
  return (
    <div className={cn("max-w-3xl", centered && "mx-auto text-center", className)}>
      <h2 className="text-3xl md:text-5xl font-bold text-ishara-indigo tracking-tight text-balance leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg md:text-xl text-ishara-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
