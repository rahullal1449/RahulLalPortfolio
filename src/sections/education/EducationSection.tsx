import React from 'react';
import { GraduationCap, MapPin, CheckCircle2 } from 'lucide-react';
import { profileConfig } from '@/config/profile.config';

export const EducationSection: React.FC = () => {
  const { education } = profileConfig;

  return (
    <section 
      id="education" 
      className="relative py-24 bg-[#05070c] border-t border-slate-800/80 cyber-dots-bg"
      aria-label="Academic Education"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-950/40 border border-indigo-800/40 text-indigo-300 text-xs font-mono uppercase tracking-wider">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Academic Background // 学歴</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Formal University Education
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Verified university degree, academic period, and cumulative performance record at Chitkara University.
          </p>
        </div>

        {/* Dedicated Academic Card */}
        <div className="glass-panel-glow rounded-3xl p-6 sm:p-10 border border-slate-800 relative overflow-hidden">
          {/* Top Background Kanji Watermark */}
          <div className="absolute top-4 right-8 font-display text-8xl font-black text-white/5 pointer-events-none select-none hidden sm:block">
            学問
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-950/60 border border-indigo-700/50 flex items-center justify-center text-indigo-400 shadow-[0_0_20px_rgba(99,102,241,0.25)] shrink-0">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <span className="text-[10px] font-mono uppercase text-neon-cyan tracking-wider">
                  Accredited University Degree
                </span>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                  {education.institution}
                </h3>
                <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>{education.location}</span>
                </div>
              </div>
            </div>

            {/* Score Highlight Badge */}
            <div className="px-5 py-3 rounded-2xl bg-surface/80 border border-neon-cyan/40 text-right shadow-[0_0_20px_rgba(0,245,255,0.15)]">
              <div className="text-[10px] font-mono text-slate-400 uppercase">Cumulative Score</div>
              <div className="text-2xl font-mono font-bold text-neon-cyan">
                {education.cgpa} <span className="text-xs text-slate-400 font-normal">/ 10.0</span>
              </div>
              <div className="text-[10px] font-mono text-emerald-400">Verified Academic Record</div>
            </div>
          </div>

          {/* Education Details Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-4 rounded-xl bg-surface/40 border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Degree Program</span>
              <div className="text-sm font-semibold text-slate-200">{education.degree}</div>
              <div className="text-xs text-slate-400">Major in Computer Science & Engineering</div>
            </div>

            <div className="p-4 rounded-xl bg-surface/40 border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Academic Period</span>
              <div className="text-sm font-semibold text-slate-200 font-mono">{education.period}</div>
              <div className="text-xs text-neon-violet">{education.level}</div>
            </div>

            <div className="p-4 rounded-xl bg-surface/40 border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-slate-500 uppercase">Foundational Coursework</span>
              <div className="text-sm font-semibold text-slate-200">Core CS Disciplines</div>
              <div className="text-xs text-slate-400">DSA, OOP, DBMS, OS, Computer Networks</div>
            </div>
          </div>

          {/* Verified Verification Disclaimer */}
          <div className="mt-8 p-3 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between text-xs text-slate-400 font-mono">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Official Academic Record • Verified from Chitkara University Registrar</span>
            </div>
            <span className="text-neon-cyan hidden sm:inline">2024–2028</span>
          </div>
        </div>
      </div>
    </section>
  );
};
