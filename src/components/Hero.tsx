import React from 'react';
import { ArrowUpRight, Github, Linkedin, FileDown, Play, Sparkles, Terminal, Code2, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-tech-grid">
      
      {/* Ambient Cyan/Teal/Emerald Aurora Glows (matching background of reference image) */}
      <div className="ambient-glow-top"></div>
      <div className="ambient-glow-right"></div>
      <div className="ambient-glow-bottom"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Hero Card Frame */}
        <div className="relative rounded-[32px] sm:rounded-[40px] bg-dark-card/90 border border-dark-border p-8 sm:p-12 lg:p-16 shadow-2xl shadow-black/80 backdrop-blur-xl overflow-hidden">
          
          {/* Subtle Inner Card Grid */}
          <div className="absolute inset-0 bg-tech-grid opacity-40 pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
            
            {/* Left Column: Typographic Presentation (7 Cols) */}
            <div className="lg:col-span-7 space-y-7 order-2 lg:order-1">
              
              {/* Friendly Greeting Pill with waving hand */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-dark-surface border border-dark-border text-xs font-mono tracking-wide text-slate-200 shadow-sm">
                <span className="text-sm">👋</span>
                <span className="font-medium">Hi, I'm {PERSONAL_INFO.name}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-lime-neon animate-ping ml-1"></span>
              </div>

              {/* Statement Headline with Editorial Serif Italic Accent */}
              <div className="space-y-1">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold tracking-tight text-white leading-[1.05]">
                  AN AI &amp; DATA SCIENCE
                </h1>
                <div className="text-3xl sm:text-5xl lg:text-6xl font-editorial-italic text-lime-neon tracking-tight drop-shadow-[0_0_20px_rgba(187,244,61,0.25)]">
                  &amp; Developer
                </div>
              </div>

              {/* Introduction Paragraph */}
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl font-sans">
                {PERSONAL_INFO.introduction}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                
                {/* Primary CTA in Electric Neon Lime */}
                <a
                  href="/assets/resume.pdf"
                  download="Ashwin_Sivaram_Resume.pdf"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-lime-neon hover:bg-lime-bright text-dark-bg text-sm font-extrabold tracking-wide transition-all shadow-lg shadow-lime-neon/30 hover:shadow-lime-neon/50 hover:-translate-y-0.5"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileDown className="w-4 h-4 stroke-[2.5]" />
                  <span>DOWNLOAD CV</span>
                </a>

                {/* Secondary Button: Explore My Work */}
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-dark-surface hover:bg-dark-border text-white border border-dark-divider hover:border-lime-neon text-sm font-medium tracking-wide transition-all hover:-translate-y-0.5 group"
                >
                  <div className="w-6 h-6 rounded-full bg-lime-neon/20 border border-lime-neon flex items-center justify-center text-lime-neon group-hover:bg-lime-neon group-hover:text-dark-bg transition-colors">
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <span>Explore My Work</span>
                </a>

                {/* Let's Connect Link */}
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full text-slate-400 hover:text-white text-sm font-mono transition-colors"
                >
                  <span>Let's Connect &rarr;</span>
                </a>
              </div>

              {/* Social Links & Academic Status Footnote */}
              <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-dark-border text-xs text-slate-400">
                <div className="flex items-center gap-3">
                  <a
                    href={PERSONAL_INFO.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-dark-surface border border-dark-border text-slate-300 hover:text-lime-neon hover:border-lime-neon transition-colors shadow-sm"
                    aria-label="GitHub Profile"
                    title="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>

                  <a
                    href={PERSONAL_INFO.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-dark-surface border border-dark-border text-slate-300 hover:text-lime-neon hover:border-lime-neon transition-colors shadow-sm"
                    aria-label="LinkedIn Profile"
                    title="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>

                <div className="font-mono text-xs">
                  <span className="text-slate-300 font-medium">Sri Shakthi Institute of Engineering and Technology</span>
                  <span className="block text-[11px] text-lime-neon font-semibold">2nd Year B.Tech &bull; AI &amp; Data Science</span>
                </div>
              </div>

            </div>

            {/* Right Column: Visual Character / Avatar with Concentric Arcs & Badges (5 Cols) */}
            <div className="lg:col-span-5 relative flex items-center justify-center order-1 lg:order-2">
              
              {/* Concentric Geometric Arcs */}
              <div className="relative w-[320px] sm:w-[400px] aspect-square flex items-center justify-center">
                
                {/* Outer Circular Arc Line with subtle lime tint */}
                <div className="absolute inset-0 rounded-full border border-lime-neon/20 pointer-events-none"></div>
                
                {/* Middle Arc Line with dash */}
                <div className="absolute inset-8 rounded-full border border-dashed border-dark-divider pointer-events-none"></div>

                {/* Inner Solid Arc Frame */}
                <div className="absolute inset-16 rounded-full border border-dark-border pointer-events-none"></div>


                {/* Character Avatar Container — FULL VIBRANT COLOR (No grayscale filter) */}
                <div className="relative z-10 w-64 sm:w-72 aspect-square rounded-full overflow-hidden border-2 border-dark-border group-hover:border-lime-neon bg-dark-surface flex items-center justify-center group shadow-2xl transition-all">
                  <img
                    src={PERSONAL_INFO.avatarVisual}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      (e.target as HTMLElement).style.display = 'none';
                      const fallback = document.getElementById('avatar-svg-fallback');
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  
                  {/* Fallback Vector Avatar */}
                  <div id="avatar-svg-fallback" className="hidden flex-col items-center justify-center p-6 text-center space-y-2">
                    <div className="w-20 h-20 rounded-full bg-dark-card border border-lime-neon flex items-center justify-center text-lime-neon">
                      <Cpu className="w-10 h-10" />
                    </div>
                    <span className="font-display font-bold text-white text-sm">ASHWIN SIVARAM</span>
                    <span className="font-mono text-[10px] text-lime-neon">AI &bull; DATA SCIENCE</span>
                  </div>
                </div>

                {/* Giant Modern Geometric Asterisk in Electric Neon Lime */}
                <div className="absolute -bottom-6 -right-6 z-20 text-lime-neon pointer-events-none select-none drop-shadow-[0_0_15px_rgba(187,244,61,0.3)]">
                  <svg className="w-24 h-24 sm:w-32 sm:h-32 text-lime-neon" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="50" y1="8" x2="50" y2="92" />
                    <line x1="8" y1="50" x2="92" y2="50" />
                    <line x1="20" y1="20" x2="80" y2="80" />
                    <line x1="20" y1="80" x2="80" y2="20" />
                    <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
