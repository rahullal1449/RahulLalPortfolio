import React, { useState } from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { verifiedTimeline } from '@/data/timeline.data';

export const ExperienceSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('All');

  const filters = ['All', 'Education', 'Core Project', 'Technical Milestone'];

  const filteredItems = verifiedTimeline.filter((item) => {
    if (selectedFilter === 'All') return true;
    return item.category === selectedFilter;
  });

  return (
    <section 
      id="experience" 
      className="relative py-24 bg-[#05070c] border-t border-slate-800/80"
      aria-label="Experience & Milestone Timeline"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-950/40 border border-emerald-800/40 text-emerald-300 text-xs font-mono uppercase tracking-wider">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Verified Timeline // 経歴マイルストーン</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Engineering & Academic Milestones
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            A verified chronological record of project architectures, academic progression, and technical problem-solving. No fabricated employment history.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-2 mb-12 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedFilter === filter
                  ? 'bg-emerald-600 text-white font-semibold shadow-sm'
                  : 'bg-surface/60 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Timeline Line */}
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-8 pl-6 md:pl-10 space-y-10">
          {filteredItems.map((item) => (
            <div key={item.id} className="relative group">
              {/* Timeline Node Point */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1.5 w-4 h-4 rounded-full bg-slate-900 border-2 border-neon-cyan flex items-center justify-center shadow-[0_0_10px_rgba(0,245,255,0.4)] group-hover:scale-110 transition-transform">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
              </div>

              {/* Milestone Card */}
              <div className="glass-panel rounded-2xl p-6 border border-slate-800/90 hover:border-slate-700 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-surface border border-slate-700 text-neon-cyan">
                      {item.category}
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> VERIFIED
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-slate-500" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-display font-bold text-white group-hover:text-neon-cyan transition-colors">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.summary}
                </p>

                {/* Milestone Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-light/40 border border-slate-700/60 text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
