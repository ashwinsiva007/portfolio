import React from 'react';
import { GraduationCap, Code2, Target, Users, Sparkles, BookOpen } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 border-t border-dark-border relative bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-2 mb-16">
          <span className="text-xs font-mono tracking-widest text-lime-neon uppercase block font-bold">
            // 01 &bull; ABOUT ME
          </span>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white tracking-tight">
            Background &amp; <span className="font-editorial-italic text-lime-neon">Aspirations</span>
          </h2>
        </div>

        {/* Two-Column Layout: Left Narrative & Pillars | Right Compact Education Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Narrative (7 Cols) */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 text-base sm:text-lg leading-relaxed">
            <p>
              I am an undergraduate student currently pursuing my second year in <strong className="text-white font-medium">Artificial Intelligence and Data Science</strong> at <strong className="text-white font-medium">Sri Shakthi Institute of Engineering and Technology (SIET)</strong>, Coimbatore.
            </p>

            <p>
              My journey in technology is driven by a clear conviction: <span className="text-white italic">the real power of algorithms lies in their practical application to solve tangible problems</span>. Rather than focusing solely on theoretical proofs, I commit to engineering working software solutions—from real-time computer vision driver monitoring systems to intelligent career navigation platforms.
            </p>

            <p>
              Through practical data science internships, hackathon participation, and technical leadership as Vice President of the Analytics Society of India (ASI) Student Chapter, I continuously seek collaborative environments where I can learn, build, and contribute meaningfully to impactful technology.
            </p>

            {/* Three Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
              <div className="p-5 rounded-2xl dark-card space-y-2 group">
                <Target className="w-5 h-5 text-lime-neon group-hover:scale-110 transition-transform" />
                <h4 className="font-display font-bold text-sm text-white">
                  Problem Solving
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Focusing on authentic pain points, algorithmic clarity, and pragmatic design before writing code.
                </p>
              </div>

              <div className="p-5 rounded-2xl dark-card space-y-2 group">
                <Code2 className="w-5 h-5 text-lime-neon group-hover:scale-110 transition-transform" />
                <h4 className="font-display font-bold text-sm text-white">
                  Applied AI
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Building functional pipelines with OpenCV, MediaPipe, Scikit-learn, and modern web frameworks.
                </p>
              </div>

              <div className="p-5 rounded-2xl dark-card space-y-2 group">
                <Users className="w-5 h-5 text-lime-neon group-hover:scale-110 transition-transform" />
                <h4 className="font-display font-bold text-sm text-white">
                  Collaborative Learning
                </h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Actively engaging in hackathons, campus workshops, and student peer mentoring.
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Compact Education Card & Quick Identity Specs (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Compact Education Card */}
            <div className="p-7 rounded-2xl dark-card space-y-5 relative overflow-hidden">
              <div className="flex items-center justify-between pb-4 border-b border-dark-divider">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-xl bg-dark-surface border border-dark-border text-lime-neon">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                      Education
                    </span>
                    <h3 className="font-display font-bold text-base text-white">
                      Academic Background
                    </h3>
                  </div>
                </div>

                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-dark-surface border border-lime-neon/40 text-lime-neon font-bold">
                  2025 – 2029
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="font-display font-bold text-lg text-white leading-snug">
                  {PERSONAL_INFO.education.degree}
                </h4>
                <p className="text-sm font-medium text-slate-200">
                  {PERSONAL_INFO.education.institution}
                </p>
                <p className="text-xs font-mono text-slate-400">
                  {PERSONAL_INFO.education.location}
                </p>
              </div>

              <div className="pt-4 border-t border-dark-divider flex items-center justify-between text-xs font-mono text-slate-300">
                <span>Status:</span>
                <span className="text-lime-neon font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-lime-neon animate-pulse"></span>
                  {PERSONAL_INFO.education.status}
                </span>
              </div>
            </div>

            {/* Quick Overview Bento Card */}
            <div className="p-6 rounded-2xl dark-card space-y-3 font-mono text-xs">
              <span className="text-[10px] uppercase text-slate-400 tracking-wider block font-bold">
                // Domain Interests &amp; Focus
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {['Artificial Intelligence', 'Machine Learning', 'Data Science', 'Data Analytics', 'Software Development', 'Real-World Problem Solving'].map((item, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-lg bg-dark-surface border border-dark-border text-slate-300 text-xs hover:border-lime-neon transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
