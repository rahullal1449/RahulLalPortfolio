import React from 'react';
import { ArrowUp, Terminal } from 'lucide-react';
import { profileConfig } from '@/config/profile.config';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#030508] border-t border-slate-900 py-12 text-slate-400 text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/60">
          {/* Brand & Monogram */}
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-surface border border-slate-700 flex items-center justify-center font-display font-black text-xs text-neon-cyan">
              RL
            </div>
            <div>
              <div className="font-display font-bold text-slate-200">
                {profileConfig.name}
              </div>
              <div className="text-[10px] font-mono text-slate-500">
                {profileConfig.education.institution} • B.E. Computer Science
              </div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs">
            <a href="#hero" className="hover:text-neon-cyan transition-colors">Home</a>
            <a href="#about" className="hover:text-neon-cyan transition-colors">About</a>
            <a href="#skills" className="hover:text-neon-cyan transition-colors">Skills</a>
            <a href="#projects" className="hover:text-neon-cyan transition-colors">Projects</a>
            <a href="#experience" className="hover:text-neon-cyan transition-colors">Timeline</a>
            <a href="#education" className="hover:text-neon-cyan transition-colors">Education</a>
            <a href="#world" className="hover:text-neon-cyan transition-colors">The World</a>
            <a href="#contact" className="hover:text-neon-cyan transition-colors">Contact</a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface/60 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-neon-cyan" />
          </button>
        </div>

        {/* Lower Sub-footer */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-slate-500">
          <div>
            &copy; {new Date().getFullYear()} {profileConfig.name}. All verified rights reserved.
          </div>
          <div className="flex items-center gap-2 text-slate-500">
            <Terminal className="w-3.5 h-3.5 text-neon-cyan" />
            <span>ARCHITECTURE // REACT_TS_THREEJS_TAILWIND</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
