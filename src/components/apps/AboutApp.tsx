import React from 'react';
import { GraduationCap, MapPin, Calendar, Target, Code2, Compass, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolio.data';

export const AboutApp: React.FC = () => {
  const { profile } = portfolioData;

  return (
    <div className="space-y-6 text-ink">
      {/* Header Identity Card */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 p-5 rounded-2xl bg-gradient-to-br from-blue-soft via-panel to-violet-soft border border-ink/10">
        {profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={profile.name}
            loading="lazy"
            className="w-20 h-20 rounded-2xl object-cover border-2 border-blue/30 shadow-soft shrink-0"
          />
        ) : (
          <div
            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue via-violet to-coral flex items-center justify-center text-white font-heading font-extrabold text-2xl shadow-soft shrink-0"
            aria-label={`${profile.name} initials`}
          >
            {profile.initials}
          </div>
        )}

        <div className="space-y-1.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-2xl font-heading font-extrabold tracking-tight text-ink">
              {profile.name}
            </h3>
            <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-mint/20 text-ink font-semibold border border-mint/40">
              CGPA {profile.cgpa}
            </span>
          </div>
          <p className="text-sm font-semibold text-blue">{profile.branch}</p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink/70">
            <span className="inline-flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5 text-violet" />
              {profile.college}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-coral" />
              Graduating {profile.graduationYear} ({profile.period})
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-mint" />
              {profile.level}
            </span>
          </div>
        </div>
      </div>

      {/* Biography */}
      <div className="p-5 rounded-2xl bg-white border border-ink/10 shadow-sm space-y-3">
        <div className="text-xs font-mono uppercase tracking-wider text-blue font-semibold">
          // About Me
        </div>
        <p className="text-sm leading-relaxed text-ink/85">{profile.bio}</p>
        <div className="pt-2 border-t border-ink/10 flex items-start gap-2 text-xs text-ink/75">
          <Target className="w-4 h-4 text-coral shrink-0 mt-0.5" />
          <span>
            <strong className="text-ink">Career Objective:</strong> {profile.careerObjective}
          </span>
        </div>
      </div>

      {/* Philosophy & Focus */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-blue-soft/60 border border-blue/20 space-y-1.5">
          <div className="text-xs font-mono font-semibold text-blue flex items-center gap-1.5">
            <Code2 className="w-4 h-4" />
            Development Philosophy
          </div>
          <p className="text-xs leading-relaxed text-ink/80">{profile.philosophy}</p>
        </div>

        <div className="p-4 rounded-2xl bg-violet-soft/60 border border-violet/20 space-y-1.5">
          <div className="text-xs font-mono font-semibold text-violet flex items-center gap-1.5">
            <Compass className="w-4 h-4" />
            Current Learning Focus
          </div>
          <p className="text-xs leading-relaxed text-ink/80">{profile.learningFocus}</p>
        </div>
      </div>

      {/* Primary Interests */}
      <div className="space-y-2.5">
        <div className="text-xs font-mono uppercase tracking-wider text-ink/60 font-semibold">
          Primary Engineering Interests
        </div>
        <div className="flex flex-wrap gap-2">
          {profile.interests.map((interest) => (
            <span
              key={interest}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-ink/12 text-xs font-medium text-ink shadow-sm"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-mint shrink-0" />
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
