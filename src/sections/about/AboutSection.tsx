import React from 'react';
import { 
  Sparkles, 
  Terminal, 
  Cpu, 
  CheckCircle2, 
  Code2, 
  Target,
  Compass
} from 'lucide-react';
import { profileConfig } from '@/config/profile.config';

export const AboutSection: React.FC = () => {
  const { bio, education, interests, careerObjective } = profileConfig;

  return (
    <section 
      id="about" 
      className="relative py-24 bg-[#05070c] border-t border-slate-800/80 cyber-dots-bg"
      aria-label="About Rahul Lal"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-neon-violet/10 border border-neon-violet/20 text-neon-violet-light text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile & Background // 自己紹介</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            About Rahul Lal
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Computer Science Engineer focused on building robust full-stack applications, intelligent systems, and computer vision architectures.
          </p>
        </div>

        {/* Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Portrait & Quick Telemetry Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Geometric Portrait Monogram HUD */}
            <div className="relative group rounded-2xl glass-panel-glow p-6 overflow-hidden">
              <div className="absolute top-0 right-0 p-4 text-[10px] font-mono text-neon-cyan uppercase">
                ID // RL_2026
              </div>

              {/* Geometric Portrait Canvas / Monogram */}
              <div className="relative w-full aspect-square max-w-[280px] mx-auto rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-700/80 flex flex-col items-center justify-center p-6 shadow-inner overflow-hidden">
                <div className="absolute inset-0 cyber-grid-bg opacity-30" />
                <div className="relative z-10 w-28 h-28 rounded-2xl bg-surface border-2 border-neon-cyan/40 flex items-center justify-center shadow-[0_0_25px_rgba(0,245,255,0.25)]">
                  <span className="font-display font-black text-4xl bg-gradient-to-tr from-neon-blue via-neon-cyan to-neon-violet bg-clip-text text-transparent">
                    RL
                  </span>
                </div>
                <div className="relative z-10 mt-4 text-center">
                  <div className="text-sm font-semibold text-slate-200">Rahul Lal</div>
                  <div className="text-xs text-slate-400 font-mono">B.E. Computer Science</div>
                  <div className="text-[10px] text-neon-cyan font-mono mt-0.5">CHITKARA UNIVERSITY</div>
                </div>

                {/* Status Beacon */}
                <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-1.5 text-[10px] font-mono text-emerald-400">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>OPEN FOR SDE INTERN ROLES</span>
                </div>
              </div>

              {/* Academic Snapshot Card */}
              <div className="mt-6 p-4 rounded-xl bg-surface/70 border border-slate-800 space-y-2 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span>University:</span>
                  <span className="text-slate-200 font-medium">{education.institution}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Location:</span>
                  <span className="text-slate-200">{education.location}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Period:</span>
                  <span className="text-slate-200 font-mono">{education.period}</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Cumulative CGPA:</span>
                  <span className="text-neon-cyan font-bold font-mono">{education.cgpa} / 10.0</span>
                </div>
                <div className="flex items-center justify-between text-slate-400">
                  <span>Current Level:</span>
                  <span className="text-neon-violet font-medium">{education.level}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio, Philosophy & Verified Interests */}
          <div className="lg:col-span-7 space-y-6">
            {/* Bio Card */}
            <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-slate-800 space-y-4">
              <div className="text-xs font-mono uppercase tracking-wider text-neon-cyan flex items-center gap-2">
                <Terminal className="w-4 h-4" />
                <span>// Professional Biography</span>
              </div>
              <p className="text-base text-slate-200 leading-relaxed font-sans">
                {bio}
              </p>
              <div className="pt-2 text-xs text-slate-400 border-t border-slate-800/80 flex items-center gap-2">
                <Target className="w-4 h-4 text-neon-violet shrink-0" />
                <span><strong className="text-slate-300">Target Objective:</strong> {careerObjective}</span>
              </div>
            </div>

            {/* Engineering Philosophy & Learning Focus */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-surface/40 border border-slate-800 space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-neon-blue flex items-center gap-1.5">
                  <Code2 className="w-4 h-4" />
                  <span>Development Philosophy</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Focus on maintainable code architecture, strict data integrity, intuitive user experiences, and bridging algorithmic rigor into practical applications.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-surface/40 border border-slate-800 space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-neon-violet flex items-center gap-1.5">
                  <Compass className="w-4 h-4" />
                  <span>Current Learning Focus</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Deepening real-time computer vision inference on web clients, advanced graph algorithms, and distributed microservices architecture.
                </p>
              </div>
            </div>

            {/* Verified Technical Interests */}
            <div className="p-6 rounded-2xl glass-panel border border-slate-800 space-y-3">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-2">
                <Cpu className="w-4 h-4 text-neon-cyan" />
                <span>// Core Areas of Engineering Interest</span>
              </div>
              <div className="flex flex-wrap gap-2.5 pt-1">
                {interests.map((interest) => (
                  <div
                    key={interest}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-light/60 border border-slate-700/70 text-xs font-medium text-slate-200 hover:border-neon-cyan/50 hover:text-white transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-neon-cyan shrink-0" />
                    <span>{interest}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
