import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/navigation/Navbar';
import { HeroSection } from '@/sections/hero/HeroSection';
import { AboutSection } from '@/sections/about/AboutSection';
import { SkillsSection } from '@/sections/skills/SkillsSection';
import { ProjectsSection } from '@/sections/projects/ProjectsSection';
import { ExperienceSection } from '@/sections/experience/ExperienceSection';
import { EducationSection } from '@/sections/education/EducationSection';
import { TheWorldSection } from '@/sections/world/TheWorldSection';
import { ContactSection } from '@/sections/contact/ContactSection';
import { Footer } from '@/components/layout/Footer';
import { CommandPalette } from '@/components/navigation/CommandPalette';
import { ResumeModal } from '@/components/modals/ResumeModal';

export const App: React.FC = () => {
  const [commandPaletteOpen, setCommandPaletteOpen] = useState<boolean>(false);
  const [resumeModalOpen, setResumeModalOpen] = useState<boolean>(false);

  // Global keyboard shortcut for Command Palette (Cmd + K or Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-cyber-text flex flex-col font-sans selection:bg-neon-violet/30 selection:text-neon-cyan">
      {/* Accessible skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-neon-blue focus:text-white focus:rounded-lg focus:shadow-xl font-medium text-xs"
      >
        Skip to main content
      </a>

      {/* Floating HUD Navigation Bar */}
      <Navbar
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Main Content Area */}
      <main id="main-content" className="flex-grow">
        <HeroSection onOpenResumeModal={() => setResumeModalOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <TheWorldSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Command Palette Dialog */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenResumeModal={() => setResumeModalOpen(true)}
      />

      {/* Global Resume Modal Dialog */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
};

export default App;
