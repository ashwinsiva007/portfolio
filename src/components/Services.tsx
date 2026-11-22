import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 border-t border-dark-border relative bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-neon uppercase block font-bold">
            // 06 &bull; EXPERTISE &amp; SERVICES
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Areas of <span className="font-editorial-italic text-lime-neon">Technical Contribution</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl">
            Practical domains where I can build, optimize, and engineer software solutions as an aspiring developer and collaborator.
          </p>
        </div>

        {/* Services List / Bento Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="p-8 rounded-2xl dark-card flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                
                {/* Number & Icon */}
                <div className="flex items-center justify-between pb-3 border-b border-dark-divider">
                  <span className="text-2xl font-display font-extrabold text-slate-500 group-hover:text-lime-neon transition-colors">
                    {service.number}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-dark-surface border border-dark-border flex items-center justify-center text-slate-400 group-hover:bg-lime-neon group-hover:text-dark-bg group-hover:border-lime-neon transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-xl text-white group-hover:text-lime-neon transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {service.description}
                </p>

                {/* Deliverables List */}
                <div className="space-y-1.5 pt-2">
                  {service.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2 text-xs font-mono text-slate-300">
                      <CheckCircle2 className="w-3 h-3 text-lime-neon flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Sub-label */}
              <div className="pt-4 border-t border-dark-divider/60 text-[10px] font-mono text-slate-400 uppercase tracking-wider">
                Technical Contribution
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
