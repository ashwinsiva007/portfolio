import React from 'react';
import { Terminal, Database, Brain, Wrench, CheckCircle } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const getCategoryIcon = (title: string) => {
    switch (title) {
      case 'Programming': return <Terminal className="w-5 h-5 text-lime-neon" />;
      case 'Data Science and Analytics': return <Database className="w-5 h-5 text-cyan-400" />;
      case 'Machine Learning and AI': return <Brain className="w-5 h-5 text-lime-neon" />;
      default: return <Wrench className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 border-t border-dark-border relative bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-neon uppercase block font-bold">
            // 02 &bull; TECHNICAL ARSENAL
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Skills &amp; <span className="font-editorial-italic text-lime-neon">Capabilities</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">
            Only technologies genuinely practiced and used in projects. Cleanly organized into capability cards without arbitrary percentages.
          </p>
        </div>

        {/* 4 Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={idx}
              className="p-7 rounded-2xl dark-card flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                
                {/* Category Header */}
                <div className="flex items-center gap-3 pb-4 border-b border-dark-divider">
                  <div className="p-2.5 rounded-xl bg-dark-surface border border-dark-border">
                    {getCategoryIcon(cat.title)}
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg text-white">
                      {cat.title}
                    </h3>
                    <span className="text-[11px] font-mono text-slate-400">
                      {cat.skills.length} confirmed competencies
                    </span>
                  </div>
                </div>

                {/* Skill Badges with Lime Hover */}
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {cat.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="group px-3.5 py-2 rounded-xl bg-dark-surface border border-dark-border hover:border-lime-neon text-xs font-mono text-slate-300 hover:text-white transition-all flex items-center gap-2 cursor-default"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-500 group-hover:bg-lime-neon transition-colors"></span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Card Footer Tag */}
              <div className="pt-4 border-t border-dark-divider/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>VERIFIED TOOLSET</span>
                <span className="text-lime-neon font-bold">PROJECT-TESTED</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
