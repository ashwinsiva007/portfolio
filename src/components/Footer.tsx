import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="border-t border-dark-border bg-dark-bg py-16 text-xs text-slate-400 font-sans relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Row: Brand & Quick Navigation */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-dark-divider">
          
          <div className="space-y-2">
            <h3 className="font-display font-bold text-xl text-white tracking-tight flex items-center gap-2">
              <span>{PERSONAL_INFO.name}</span>
              <span className="w-2 h-2 rounded-full bg-lime-neon"></span>
            </h3>
            <p className="text-xs font-mono text-slate-400 max-w-md">
              {PERSONAL_INFO.headline}
            </p>
          </div>

          {/* Quick Nav Links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-slate-300 hover:text-lime-neon transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

        </div>

        {/* Bottom Footer Row: Social Links, Copyright & Back to Top */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-4 text-slate-300">
            <a
              href={PERSONAL_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-dark-card border border-dark-border hover:text-lime-neon hover:border-lime-neon transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-dark-card border border-dark-border hover:text-lime-neon hover:border-lime-neon transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.links.email}`}
              className="p-2 rounded-lg bg-dark-card border border-dark-border hover:text-lime-neon hover:border-lime-neon transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <div className="text-center sm:text-right font-mono text-[11px] text-slate-400 space-y-1">
            <p>&copy; {new Date().getFullYear()} Ashwin Sivaram. All rights reserved.</p>
            <p className="text-slate-300">Sri Shakthi Institute of Engineering and Technology</p>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-full bg-dark-card border border-dark-border text-slate-300 hover:text-dark-bg hover:bg-lime-neon hover:border-lime-neon transition-all"
            title="Return to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4 stroke-[2.5]" />
          </button>

        </div>

      </div>
    </footer>
  );
};
