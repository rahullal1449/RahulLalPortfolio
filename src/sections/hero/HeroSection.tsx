import React from 'react';
import { 
  ArrowDown, 
  FileText, 
  Layers, 
  Mail, 
  FolderGit2, 
  Sparkles
} from 'lucide-react';
import { profileConfig } from '@/config/profile.config';
import { FuturisticCityScene } from '@/three/scenes/FuturisticCityScene';
import { Button } from '@/components/ui/Button';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResumeModal }) => {
  const { name, kanjiName, title, subTitle, headline, tagline, education, socials } = profileConfig;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="hero" 
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-12"
      aria-label="Welcome and Introduction"
    >
      {/* Real-time Three.js 3D Background */}
      <div className="absolute inset-0 z-0">
        <FuturisticCityScene />
      </div>

      {/* Cyber Grid & Scanline Atmosphere Overlay */}
      <div className="absolute inset-0 z-1 pointer-events-none scanlines-overlay opacity-30" />
      <div className="absolute inset-0 z-1 pointer-events-none bg-gradient-to-b from-[#05070c]/50 via-transparent to-[#05070c]" />

      {/* Foreground Hero HUD Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Top Telemetry Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0b1020]/80 border border-neon-cyan/30 text-neon-cyan text-xs font-mono shadow-[0_0_20px_rgba(0,245,255,0.15)] mb-6 animate-pulse-subtle">
          <Sparkles className="w-3.5 h-3.5 text-neon-cyan" />
          <span>{education.institution.toUpperCase()} // B.E. CSE // CGPA: {education.cgpa}</span>
        </div>

        {/* Japanese Sub-label & Main Name Display */}
        <div className="relative">
          {kanjiName && (
            <div className="text-xs font-display tracking-widest text-neon-violet/80 uppercase mb-1">
              {kanjiName}
            </div>
          )}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-black tracking-tight text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
            <span className="bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent">
              {name}
            </span>
          </h1>
        </div>

        {/* Roles & Headline */}
        <p className="mt-3 text-sm sm:text-base md:text-lg font-mono text-neon-cyan tracking-wide font-medium">
          {title} <span className="text-slate-500">|</span> {subTitle}
        </p>

        <h2 className="mt-5 text-xl sm:text-2xl md:text-3xl font-display font-bold text-slate-100 max-w-3xl leading-snug">
          "{headline}"
        </h2>

        <p className="mt-4 text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
          {tagline}
        </p>

        {/* Primary & Secondary Action Hub */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <Button
            size="lg"
            variant="primary"
            icon={<Layers className="w-4 h-4" />}
            onClick={() => scrollTo('projects')}
          >
            Explore My Work
          </Button>

          <Button
            size="lg"
            variant="secondary"
            icon={<FileText className="w-4 h-4" />}
            onClick={onOpenResumeModal}
          >
            Download Resume
          </Button>

          <Button
            size="lg"
            variant="outline"
            icon={<Mail className="w-4 h-4" />}
            onClick={() => scrollTo('contact')}
          >
            Contact Me
          </Button>

          {/* GitHub action: configured external link */}
          <Button
            size="lg"
            variant="ghost"
            icon={<FolderGit2 className="w-4 h-4" />}
            onClick={() => {
              if (socials.github) {
                window.open(socials.github, '_blank', 'noopener,noreferrer');
              } else {
                alert('GitHub URL is centrally configured in src/config/profile.config.ts. Update with your real link.');
              }
            }}
          >
            View GitHub
          </Button>
        </div>

        {/* Verified Credential Highlights */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-2xl text-left">
          <div className="p-3 rounded-xl bg-surface/60 border border-slate-800/80 backdrop-blur-sm">
            <div className="text-[10px] font-mono text-slate-500 uppercase">Education</div>
            <div className="text-xs font-semibold text-slate-200 mt-0.5">{education.institution}</div>
            <div className="text-[11px] text-slate-400">{education.period}</div>
          </div>

          <div className="p-3 rounded-xl bg-surface/60 border border-slate-800/80 backdrop-blur-sm">
            <div className="text-[10px] font-mono text-slate-500 uppercase">Academic Score</div>
            <div className="text-xs font-semibold text-neon-cyan mt-0.5">CGPA: {education.cgpa} / 10.0</div>
            <div className="text-[11px] text-slate-400">Computer Science Eng.</div>
          </div>

          <div className="col-span-2 sm:col-span-1 p-3 rounded-xl bg-surface/60 border border-slate-800/80 backdrop-blur-sm">
            <div className="text-[10px] font-mono text-slate-500 uppercase">Target Role</div>
            <div className="text-xs font-semibold text-neon-violet mt-0.5">SDE / SDE Intern</div>
            <div className="text-[11px] text-slate-400">Available for Opportunities</div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollTo('about')}
          className="mt-12 flex flex-col items-center gap-2 text-slate-400 hover:text-neon-cyan transition-colors group focus:outline-none"
          aria-label="Scroll to About section"
        >
          <span className="text-[10px] font-mono tracking-widest uppercase">INITIALIZE EXPLORATION</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-neon-cyan" />
        </button>
      </div>
    </section>
  );
};
