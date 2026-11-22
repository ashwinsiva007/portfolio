import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Github, Linkedin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Achievements', href: '#achievements', id: 'achievements' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sectionIds = navLinks.map(l => l.id);
      for (const id of [...sectionIds].reverse()) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 160) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'py-3.5 bg-dark-bg/90 backdrop-blur-md border-b border-dark-border shadow-xl shadow-black/50'
        : 'py-5 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo (AS Monogram with Lime Dot) */}
        <a 
          href="#home"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Ashwin Sivaram Home"
        >
          <div className="relative w-9 h-9 rounded-xl bg-dark-card border border-dark-border flex items-center justify-center font-display font-bold text-sm text-white group-hover:border-lime-neon transition-colors shadow-sm">
            <span>AS</span>
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-lime-neon animate-pulse"></span>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold tracking-tight text-white text-sm group-hover:text-lime-neon transition-colors">
              ASHWIN SIVARAM
            </span>
            <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
              AI &bull; DATA SCIENCE
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-dark-card/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-dark-border text-xs">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`px-3 py-1.5 rounded-full transition-all duration-200 tracking-wide font-medium ${
                  isActive
                    ? 'bg-lime-neon text-dark-bg font-bold shadow-md shadow-lime-neon/20'
                    : 'text-slate-300 hover:text-white hover:bg-dark-surface'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Action: Let's Connect CTA & Social Icons */}
        <div className="hidden sm:flex items-center gap-3">
          <a
            href={PERSONAL_INFO.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-dark-card border border-dark-border text-slate-300 hover:text-lime-neon hover:border-lime-neon transition-colors"
            title="GitHub Profile"
            aria-label="GitHub Profile"
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href={PERSONAL_INFO.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-dark-card border border-dark-border text-slate-300 hover:text-lime-neon hover:border-lime-neon transition-colors"
            title="LinkedIn Profile"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-lime-neon hover:bg-lime-bright text-dark-bg text-xs font-bold tracking-wide transition-all shadow-md shadow-lime-neon/25 hover:shadow-lime-neon/40 hover:-translate-y-0.5"
          >
            <span>Let's Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="#contact"
            className="px-3 py-1.5 rounded-full bg-lime-neon text-dark-bg text-xs font-bold"
          >
            Connect
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-dark-card border border-dark-border text-slate-300 hover:text-white"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 px-4 pt-2 pb-6 bg-dark-bg/95 backdrop-blur-xl border-b border-dark-border shadow-2xl">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-lime-neon text-dark-bg font-bold'
                    : 'text-slate-300 hover:text-white hover:bg-dark-card'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-dark-divider flex gap-2">
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 text-center rounded-lg bg-dark-card border border-dark-border text-xs text-slate-300"
              >
                GitHub
              </a>
              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 text-center rounded-lg bg-dark-card border border-dark-border text-xs text-slate-300"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
