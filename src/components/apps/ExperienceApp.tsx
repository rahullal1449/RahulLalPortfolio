import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Info } from 'lucide-react';
import { portfolioData } from '@/data/portfolio.data';
import { useReducedMotion } from '@/utils/motion';

export const ExperienceApp: React.FC = () => {
  const reduced = useReducedMotion();

  const hasInternshipOrHackathon = portfolioData.experience.some(
    (item) => item.type === 'Internship' || item.type === 'Hackathon'
  );

  return (
    <div className="space-y-5 text-ink">
      {!hasInternshipOrHackathon && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-sun-soft/80 border border-sun/40 text-xs text-ink/85">
          <Info className="w-4 h-4 text-ink shrink-0 mt-0.5" />
          <span>
            Showing verified academic and engineering project milestones. Internships and hackathons will appear here once added.
          </span>
        </div>
      )}

      <div className="relative pl-6 border-l-2 border-ink/15 space-y-5 ml-2">
        {portfolioData.experience.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: reduced ? 0 : idx * 0.06 }}
            className="relative"
          >
            {/* Node dot */}
            <span className="absolute -left-[31px] top-2 w-3.5 h-3.5 rounded-full bg-sun border-2 border-ink shadow-sm" />

            <div className="p-4 rounded-2xl bg-white border border-ink/10 shadow-sm space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-sun-soft text-ink border border-sun/40">
                    {item.type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-ink/60">
                    <CheckCircle2 className="w-3 h-3 text-mint" /> Verified
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-ink/65">
                  <Calendar className="w-3.5 h-3.5" />
                  {item.period}
                </span>
              </div>

              <div>
                <h3 className="font-heading font-bold text-base text-ink">{item.title}</h3>
                <div className="text-xs font-medium text-blue">{item.organization}</div>
              </div>

              <p className="text-xs text-ink/80 leading-relaxed">{item.summary}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md bg-panel border border-ink/10 font-mono text-[10px] text-ink/75"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
