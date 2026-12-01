import React from 'react';
import { ArrowUpRight, Filter } from 'lucide-react';
import { portfolioData } from '@/data/portfolio.data';
import { AccentColor } from '@/types';

interface SkillsAppProps {
  onSelectSkill: (skillName: string) => void;
  activeSkill?: string | null;
}

const ACCENT_CLASSES: Record<AccentColor, { badge: string; chipHover: string; dot: string }> = {
  blue: {
    badge: 'bg-blue-soft text-blue border-blue/25',
    chipHover: 'hover:bg-blue hover:text-white hover:border-blue',
    dot: 'bg-blue',
  },
  coral: {
    badge: 'bg-coral-soft text-coral border-coral/25',
    chipHover: 'hover:bg-coral hover:text-white hover:border-coral',
    dot: 'bg-coral',
  },
  sun: {
    badge: 'bg-sun-soft text-ink border-sun/45',
    chipHover: 'hover:bg-sun hover:text-ink hover:border-sun',
    dot: 'bg-sun',
  },
  mint: {
    badge: 'bg-mint-soft text-ink border-mint/40',
    chipHover: 'hover:bg-mint hover:text-ink hover:border-mint',
    dot: 'bg-mint',
  },
  violet: {
    badge: 'bg-violet-soft text-violet border-violet/25',
    chipHover: 'hover:bg-violet hover:text-white hover:border-violet',
    dot: 'bg-violet',
  },
  ink: {
    badge: 'bg-ink/5 text-ink border-ink/20',
    chipHover: 'hover:bg-ink hover:text-white hover:border-ink',
    dot: 'bg-ink',
  },
};

export const SkillsApp: React.FC<SkillsAppProps> = ({ onSelectSkill, activeSkill }) => {
  return (
    <div className="space-y-5 text-ink">
      <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl bg-mint-soft/70 border border-mint/30 text-xs">
        <span className="flex items-center gap-2 font-medium text-ink">
          <Filter className="w-4 h-4 text-ink shrink-0" />
          Click any skill chip to filter matching projects automatically.
        </span>
        {activeSkill && (
          <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-ink text-white">
            Active: {activeSkill}
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {portfolioData.skills.map((group) => {
          const style = ACCENT_CLASSES[group.accent];
          return (
            <div
              key={group.id}
              className="p-4 rounded-2xl bg-white border border-ink/10 shadow-sm space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
                  <h3 className="font-heading font-bold text-sm text-ink">{group.title}</h3>
                </div>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${style.badge}`}>
                  {group.skills.length} skills
                </span>
              </div>

              <p className="text-xs text-ink/65">{group.description}</p>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const isActive = activeSkill?.toLowerCase() === skill.name.toLowerCase();
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => onSelectSkill(skill.name)}
                      title={`${skill.detail} — Click to filter projects`}
                      className={`group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-all duration-150 ${
                        isActive
                          ? 'bg-ink text-white border-ink shadow-sm'
                          : `bg-panel border-ink/12 text-ink ${style.chipHover}`
                      }`}
                    >
                      <span>{skill.name}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60 group-hover:opacity-100 transition-opacity" />
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
