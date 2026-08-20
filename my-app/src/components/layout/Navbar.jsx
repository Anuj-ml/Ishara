import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { Button } from '../ui/Button';

export function Navbar({ onNavigate, currentView }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    // We use a simple intersection observer trick or window event listener to track scroll since Lenis just updates native scroll.
    const handleScroll = () => {
      if (window.scrollY > 40 !== isScrolled) {
        setIsScrolled(window.scrollY > 40);
      }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // GSAP animation for state change
    if (navRef.current) {
      gsap.to(navRef.current, {
        backgroundColor: isScrolled ? "rgba(247, 243, 234, 0.9)" : "rgba(247, 243, 234, 0)",
        backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
        borderBottomColor: isScrolled ? "var(--color-ishara-border)" : "transparent",
        paddingTop: isScrolled ? "0.75rem" : "1.25rem",
        paddingBottom: isScrolled ? "0.75rem" : "1.25rem",
        duration: 0.3,
        ease: "power2.out"
      });
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  const navLinks = [
    { name: 'Platform', href: '#what-is-ishara' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Learning', href: '#learning' },
    { name: 'About', href: '#ecosystem' },
  ];

  return (
    <header 
      ref={navRef}
      className={clsx(
        "fixed top-0 left-0 right-0 z-[90] transition-colors",
        "border-b border-transparent" // initial state handled by GSAP
      )}
    >
      <div className="container mx-auto px-6 max-w-[1240px] flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-3 cursor-pointer select-none"
          onClick={() => onNavigate && onNavigate('landing')}
        >
          <div className="w-9 h-9 rounded-full bg-ishara-indigo flex items-center justify-center text-white font-bold tracking-tighter shadow-sm">
            I
          </div>
          <span className="text-xl font-bold tracking-tight text-ishara-indigo">
            ISHARA
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {currentView === 'landing' ? (
            navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-[15px] font-medium text-ishara-ink/80 hover:text-ishara-terracotta transition-colors"
              >
                {link.name}
              </a>
            ))
          ) : (
            <button 
              onClick={() => onNavigate && onNavigate('landing')}
              className="text-[15px] font-semibold text-ishara-indigo hover:text-ishara-terracotta transition-colors cursor-pointer"
            >
              ← Back to Landing Page
            </button>
          )}
        </nav>

        {/* Call to Action */}
        <div className="hidden md:block">
          {currentView === 'landing' ? (
            <Button 
              variant="primary" 
              size="sm" 
              className="px-5 cursor-pointer"
              onClick={() => onNavigate && onNavigate('dashboard')}
            >
              Explore Ishara
            </Button>
          ) : (
            <span className="text-xs font-bold text-ishara-terracotta bg-ishara-terracotta/10 px-3 py-1 rounded-full">
              Inclusivity Mode
            </span>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-ishara-ink p-2 -mr-2 cursor-pointer"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 border-t border-ishara-border p-6 flex flex-col gap-4 shadow-xl bg-ishara-surface">
          {currentView === 'landing' ? (
            <>
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-lg font-medium text-ishara-ink block py-3 border-b border-ishara-border/50"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <Button 
                variant="primary" 
                className="mt-4 w-full h-12 text-base cursor-pointer"
                onClick={() => {
                  onNavigate && onNavigate('dashboard');
                  setIsMobileMenuOpen(false);
                }}
              >
                Explore Ishara
              </Button>
            </>
          ) : (
            <button 
              onClick={() => {
                onNavigate && onNavigate('landing');
                setIsMobileMenuOpen(false);
              }}
              className="text-lg font-medium text-ishara-indigo text-left py-3 block cursor-pointer"
            >
              ← Back to Landing Page
            </button>
          )}
        </div>
      )}
    </header>
  );
}

