import React from 'react';
import { Award, Trophy, Users, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-24 border-t border-dark-border relative bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-neon uppercase block font-bold">
            // 05 &bull; RECOGNITION &amp; ACTIVITIES
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Achievements &amp; <span className="font-editorial-italic text-lime-neon">Leadership</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">
            Verified hackathon participations, student executive leadership, and technical community engagement.
          </p>
        </div>

        {/* Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="p-7 rounded-2xl dark-card flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                
                {/* Category & Badge */}
                <div className="flex items-center justify-between pb-3 border-b border-dark-divider">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider font-semibold">
                    {item.category}
                  </span>
                  {item.highlight && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-dark-surface border border-lime-neon/40 text-lime-neon font-bold">
                      {item.highlight}
                    </span>
                  )}
                </div>

                {/* Title & Organization */}
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-lg text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-slate-300">
                    {item.organization}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {item.description}
                </p>

              </div>

              {/* Verified Tag in Lime */}
              <div className="pt-4 border-t border-dark-divider/60 flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>STATUS: VERIFIED</span>
                <span className="flex items-center gap-1 text-lime-neon font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  AUTHENTIC
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
