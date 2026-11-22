import React from 'react';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 border-t border-dark-border relative bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-neon uppercase block font-bold">
            // 03 &bull; EXPERIENCE
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Professional <span className="font-editorial-italic text-lime-neon">Journey</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">
            Practical industry exposure applying data science and machine learning pipelines to real-world analytical problems.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="max-w-4xl space-y-8">
          {EXPERIENCE_ITEMS.map((exp, idx) => (
            <div
              key={idx}
              className="p-8 sm:p-9 rounded-2xl dark-card space-y-6 relative border-l-4 border-l-lime-neon"
            >
              {/* Header: Company & Role */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-dark-divider">
                <div className="space-y-1">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-dark-surface border border-dark-border text-lime-neon">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-2xl text-white">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-slate-300">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono text-slate-400 self-start sm:self-auto">
                  <span className="px-3 py-1 rounded-full bg-dark-surface border border-lime-neon/40 text-lime-neon font-bold">
                    {exp.period}
                  </span>
                  <span className="text-slate-600">&bull;</span>
                  <span>{exp.type}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {exp.description}
              </p>

              {/* Verified Contributions */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block font-bold">
                  Key Technical Work:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
                  {exp.contributions.map((item, cIdx) => (
                    <div key={cIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-lime-neon mt-0.5 flex-shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies Applied */}
              <div className="pt-4 border-t border-dark-divider flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono text-slate-400 mr-1">Tools:</span>
                {exp.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-lg bg-dark-surface border border-dark-border text-xs font-mono text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
