import React, { useState } from 'react';
import { Monitor, ArrowUp, Sparkles } from 'lucide-react';
import { portfolioData } from '@/data/portfolio.data';
import { AboutApp } from '@/components/apps/AboutApp';
import { SkillsApp } from '@/components/apps/SkillsApp';
import { ProjectsApp } from '@/components/apps/ProjectsApp';
import { ExperienceApp } from '@/components/apps/ExperienceApp';
import { CertificatesApp } from '@/components/apps/CertificatesApp';
import { ResumeApp } from '@/components/apps/ResumeApp';
import { ContactApp } from '@/components/apps/ContactApp';

interface SimpleViewProps {
  onSwitchAnimatedView: () => void;
}

export const SimpleView: React.FC<SimpleViewProps> = ({ onSwitchAnimatedView }) => {
  const { profile, certificates } = portfolioData;
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const handleSelectSkill = (skillName: string) => {
    setSelectedSkill(skillName);
    const el = document.getElementById('simple-projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { href: '#simple-about', label: 'About' },
    { href: '#simple-skills', label: 'Skills' },
    { href: '#simple-projects', label: 'Projects' },
    { href: '#simple-experience', label: 'Experience' },
    ...(certificates.length > 0 ? [{ href: '#simple-certificates', label: 'Certificates' }] : []),
    { href: '#simple-resume', label: 'Resume' },
    { href: '#simple-contact', label: 'Contact' },
  ];

  return (
    <div className="min-h-screen os-wallpaper dot-pattern text-ink">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 os-glass border-b border-ink/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <a href="#simple-top" className="flex items-center gap-2.5 shrink-0">
            <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue to-violet text-white font-heading font-extrabold text-xs flex items-center justify-center">
              {profile.initials}
            </span>
            <span className="font-heading font-bold text-sm text-ink">{profile.name}</span>
          </a>

          <nav className="hidden md:flex items-center gap-1" aria-label="Simple view navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-3 py-1.5 rounded-full text-xs font-semibold text-ink/75 hover:text-ink hover:bg-white/80 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={onSwitchAnimatedView}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-blue to-violet text-white text-xs font-semibold shadow-soft hover:opacity-95 transition-opacity shrink-0"
          >
            <Monitor className="w-3.5 h-3.5" />
            <span>Animated OS view</span>
          </button>
        </div>
      </header>

      <main id="simple-top" className="max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-12">
        {/* Clean Intro Header */}
        <section className="p-6 sm:p-10 rounded-3xl bg-white/90 border border-ink/10 shadow-soft space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-soft text-blue text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{profile.branch} • {profile.college}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading font-extrabold animate-gradient-text">
            {profile.name}
          </h1>
          <p className="text-sm sm:text-base text-ink/80 max-w-2xl mx-auto leading-relaxed">
            {profile.tagline}
          </p>
        </section>

        {/* About */}
        <section id="simple-about" className="space-y-4 scroll-mt-20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-blue" />
            <h2 className="text-2xl font-heading font-extrabold text-ink">About</h2>
          </div>
          <div className="p-5 sm:p-6 rounded-3xl bg-panel/95 border border-ink/10 shadow-soft">
            <AboutApp />
          </div>
        </section>

        {/* Skills */}
        <section id="simple-skills" className="space-y-4 scroll-mt-20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-mint" />
            <h2 className="text-2xl font-heading font-extrabold text-ink">Skills</h2>
          </div>
          <div className="p-5 sm:p-6 rounded-3xl bg-panel/95 border border-ink/10 shadow-soft">
            <SkillsApp onSelectSkill={handleSelectSkill} activeSkill={selectedSkill} />
          </div>
        </section>

        {/* Projects */}
        <section id="simple-projects" className="space-y-4 scroll-mt-20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-violet" />
            <h2 className="text-2xl font-heading font-extrabold text-ink">Projects</h2>
          </div>
          <div className="p-5 sm:p-6 rounded-3xl bg-panel/95 border border-ink/10 shadow-soft">
            <ProjectsApp
              selectedSkill={selectedSkill}
              onClearSkill={() => setSelectedSkill(null)}
            />
          </div>
        </section>

        {/* Experience */}
        <section id="simple-experience" className="space-y-4 scroll-mt-20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-sun" />
            <h2 className="text-2xl font-heading font-extrabold text-ink">Experience & Milestones</h2>
          </div>
          <div className="p-5 sm:p-6 rounded-3xl bg-panel/95 border border-ink/10 shadow-soft">
            <ExperienceApp />
          </div>
        </section>

        {/* Certificates (hidden automatically when empty) */}
        {certificates.length > 0 && (
          <section id="simple-certificates" className="space-y-4 scroll-mt-20">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-violet" />
              <h2 className="text-2xl font-heading font-extrabold text-ink">Certificates</h2>
            </div>
            <div className="p-5 sm:p-6 rounded-3xl bg-panel/95 border border-ink/10 shadow-soft">
              <CertificatesApp />
            </div>
          </section>
        )}

        {/* Resume */}
        <section id="simple-resume" className="space-y-4 scroll-mt-20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-ink" />
            <h2 className="text-2xl font-heading font-extrabold text-ink">Resume</h2>
          </div>
          <div className="p-5 sm:p-6 rounded-3xl bg-panel/95 border border-ink/10 shadow-soft">
            <ResumeApp />
          </div>
        </section>

        {/* Contact */}
        <section id="simple-contact" className="space-y-4 scroll-mt-20">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-coral" />
            <h2 className="text-2xl font-heading font-extrabold text-ink">Contact</h2>
          </div>
          <div className="p-5 sm:p-6 rounded-3xl bg-panel/95 border border-ink/10 shadow-soft">
            <ContactApp />
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10 bg-white/60 py-8 mt-8">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-xs text-ink/70">
          <span>
            &copy; {new Date().getFullYear()} {profile.name} • {profile.college}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onSwitchAnimatedView}
              className="font-semibold text-blue hover:underline"
            >
              Return to Animated OS View
            </button>
            <a
              href="#simple-top"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white border border-ink/15 text-ink hover:border-blue"
            >
              Top <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};
