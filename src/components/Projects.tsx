import React from 'react';
import { ArrowUpRight, Github, CheckCircle2, Sparkles, AlertCircle } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 border-t border-dark-border relative bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-neon uppercase block font-bold">
            // 04 &bull; FEATURED PROJECTS
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Selected <span className="font-editorial-italic text-lime-neon">Engineering Work</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">
            Detailed case studies and engineering implementations. Transparently presenting active builds and evolving platforms.
          </p>
        </div>

        {/* Large Project Cards */}
        <div className="space-y-12">
          {FEATURED_PROJECTS.map((project, index) => (
            <article
              key={project.id}
              className="p-8 sm:p-10 rounded-3xl dark-card grid grid-cols-1 lg:grid-cols-12 gap-8 items-center group relative overflow-hidden"
            >
              {/* Left Column: Visual / Thumbnail Preview — FULL VIVID COLOR (No grayscale filter) */}
              <div className="lg:col-span-5 relative aspect-[16/10] rounded-2xl overflow-hidden bg-dark-surface border border-dark-divider flex items-center justify-center">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = 'none';
                  }}
                />

                {/* Status Badge in Lime */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-wider bg-dark-bg/95 backdrop-blur-md border border-lime-neon/60 text-lime-neon font-bold shadow-md">
                    {project.status || 'Active Project'}
                  </span>
                  {project.isOngoing && (
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-dark-surface/95 backdrop-blur-md border border-dark-border text-slate-200 font-medium">
                      Under Development
                    </span>
                  )}
                </div>

                {/* Index Monogram */}
                <div className="absolute bottom-4 right-4 z-10 text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-dark-bg/90 border border-dark-divider text-lime-neon">
                  0{index + 1}
                </div>
              </div>

              {/* Right Column: Project Details (7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                
                <div className="space-y-2">
                  <div className="text-xs font-mono text-lime-neon uppercase tracking-wider font-bold">
                    {project.category}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white group-hover:text-lime-neon transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm font-mono text-slate-300">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>

                {/* Key Features Checklist */}
                <div className="space-y-2 pt-1">
                  <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block font-bold">
                    Key Features:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                    {project.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-lime-neon mt-0.5 flex-shrink-0" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Technologies Badges & GitHub Button in Lime */}
                <div className="pt-4 border-t border-dark-divider flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg bg-dark-surface border border-dark-border text-[11px] font-mono text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-neon hover:bg-lime-bright text-dark-bg text-xs font-extrabold tracking-wide transition-all shadow-md shadow-lime-neon/20 hover:-translate-y-0.5"
                  >
                    <Github className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>View Repository</span>
                    <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                  </a>
                </div>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
