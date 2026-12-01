import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LogOut, LayoutList, Sparkles } from 'lucide-react';
import { AppId } from '@/types';
import { portfolioData } from '@/data/portfolio.data';
import { getVisibleApps } from './appRegistry';
import { OSWindow } from './OSWindow';
import { AboutApp } from '@/components/apps/AboutApp';
import { ProjectsApp } from '@/components/apps/ProjectsApp';
import { SkillsApp } from '@/components/apps/SkillsApp';
import { ExperienceApp } from '@/components/apps/ExperienceApp';
import { CertificatesApp } from '@/components/apps/CertificatesApp';
import { ContactApp } from '@/components/apps/ContactApp';
import { ResumeApp } from '@/components/apps/ResumeApp';
import { TerminalApp } from '@/components/apps/TerminalApp';
import { ProfileAvatar } from '@/components/ui/ProfileAvatar';
import { useReducedMotion } from '@/utils/motion';

interface DesktopOSProps {
  onExitToIntro: () => void;
  onSwitchSimpleView: () => void;
}

interface OpenWindowMeta {
  id: AppId;
  zIndex: number;
  isMaximized: boolean;
  offset: { x: number; y: number };
}

export const DesktopOS: React.FC<DesktopOSProps> = ({
  onExitToIntro,
  onSwitchSimpleView,
}) => {
  const { profile } = portfolioData;
  const visibleApps = getVisibleApps();
  const reducedMotion = useReducedMotion();
  const desktopAreaRef = useRef<HTMLDivElement>(null);

  const [clockText, setClockText] = useState<string>('');
  const [windows, setWindows] = useState<OpenWindowMeta[]>([]);
  const topZRef = useRef<number>(40);
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  // Live clock in top bar
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClockText(
        now.toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }) +
          ' • ' +
          now.toLocaleDateString([], {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  // Esc closes the topmost focused window
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && windows.length > 0) {
        const topmost = windows.reduce((prev, cur) =>
          cur.zIndex > prev.zIndex ? cur : prev
        );
        closeWindow(topmost.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [windows]);

  const openOrFocusApp = (id: AppId) => {
    topZRef.current += 1;
    const nextZ = topZRef.current;
    setWindows((prev) => {
      const exists = prev.find((w) => w.id === id);
      if (exists) {
        return prev.map((w) => (w.id === id ? { ...w, zIndex: nextZ } : w));
      }
      const cascadeIndex = prev.length % 5;
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1200;
      const baseX = Math.max(24, Math.min(vw - 780, 160 + cascadeIndex * 34));
      const baseY = 76 + cascadeIndex * 28;
      return [
        ...prev,
        {
          id,
          zIndex: nextZ,
          isMaximized: false,
          offset: { x: baseX, y: baseY },
        },
      ];
    });
  };

  const closeWindow = (id: AppId) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  };

  const toggleMaximize = (id: AppId) => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isMaximized: !w.isMaximized } : w))
    );
  };

  const handleSkillClick = (skillName: string) => {
    setSelectedSkill(skillName);
    openOrFocusApp('projects');
  };

  const highestZ = windows.reduce((max, w) => Math.max(max, w.zIndex), 0);

  const renderAppContent = (id: AppId) => {
    switch (id) {
      case 'about':
        return <AboutApp />;
      case 'projects':
        return (
          <ProjectsApp
            selectedSkill={selectedSkill}
            onClearSkill={() => setSelectedSkill(null)}
          />
        );
      case 'skills':
        return <SkillsApp onSelectSkill={handleSkillClick} activeSkill={selectedSkill} />;
      case 'experience':
        return <ExperienceApp />;
      case 'certificates':
        return <CertificatesApp />;
      case 'contact':
        return <ContactApp />;
      case 'resume':
        return <ResumeApp />;
      case 'terminal':
        return <TerminalApp />;
    }
  };

  return (
    <div className="relative min-h-screen w-full os-wallpaper dot-pattern flex flex-col overflow-hidden select-none">
      {/* Top OS Menu Bar */}
      <header className="relative z-50 h-12 px-3 sm:px-5 os-glass border-b border-ink/10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <ProfileAvatar size="xs" />
          <span className="font-heading font-bold text-sm text-ink truncate">
            {profile.name}
          </span>
          <span className="hidden md:inline text-[11px] font-mono text-ink/55 truncate">
            // {profile.branch}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline-block font-mono text-xs text-ink/75 px-2.5 py-1 rounded-full bg-white/60 border border-ink/10">
            {clockText}
          </span>

          <button
            type="button"
            onClick={onSwitchSimpleView}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/85 border border-ink/15 text-xs font-semibold text-ink hover:border-blue transition-colors"
          >
            <LayoutList className="w-3.5 h-3.5 text-blue" />
            <span>Simple view</span>
          </button>

          <button
            type="button"
            onClick={onExitToIntro}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink text-white text-xs font-semibold hover:bg-coral transition-colors"
            title="Exit Desktop back to Intro"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Exit</span>
          </button>
        </div>
      </header>

      {/* Main Desktop Canvas */}
      <div
        ref={desktopAreaRef}
        className="relative flex-1 p-4 sm:p-6 pb-28 overflow-y-auto md:overflow-hidden"
      >
        {/* Welcome Inside Banner */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="md:absolute md:right-8 md:top-8 max-w-sm mb-6 md:mb-0 p-5 rounded-3xl os-glass border border-white/80 shadow-soft"
        >
          <div className="flex items-center gap-3.5">
            <ProfileAvatar size="md" fallbackToInitials={false} />
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-violet">
                <Sparkles className="w-3.5 h-3.5" />
                {profile.name} Workspace
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-ink mt-0.5">
                Welcome inside
              </h2>
            </div>
          </div>
          <p className="text-xs text-ink/75 mt-2 leading-relaxed">
            Click any app icon or dock item below to inspect projects, filter skills, open the terminal, or view my resume.
          </p>
        </motion.div>

        {/* Desktop & Mobile App Icons Grid (3-column on mobile 360px+) */}
        <div
          className="grid grid-cols-3 md:grid-cols-2 md:w-fit gap-3 sm:gap-4"
          role="list"
          aria-label="Desktop Applications"
        >
          {visibleApps.map((app, idx) => {
            const isOpen = windows.some((w) => w.id === app.id);
            return (
              <motion.button
                key={app.id}
                type="button"
                role="listitem"
                onClick={() => openOrFocusApp(app.id)}
                initial={reducedMotion ? false : { opacity: 0, scale: 0.75, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 26,
                  delay: reducedMotion ? 0 : idx * 0.045,
                }}
                whileHover={reducedMotion ? undefined : { y: -3, scale: 1.03 }}
                whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                className="group flex flex-col items-center gap-1.5 p-2 rounded-2xl hover:bg-white/60 focus-visible:bg-white/75 transition-colors w-full md:w-28 text-center"
              >
                <div
                  className={`relative w-14 h-14 rounded-2xl flex items-center justify-center shadow-soft ${app.iconBgClass} group-hover:shadow-window transition-shadow`}
                >
                  {app.icon}
                  {isOpen && (
                    <span
                      className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-mint border-2 border-panel"
                      title="Open"
                    />
                  )}
                </div>
                <span className="text-[11px] sm:text-xs font-semibold text-ink px-2 py-0.5 rounded-full bg-white/80 border border-ink/10 whitespace-nowrap">
                  {app.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Open Windows Layer */}
        <AnimatePresence>
          {windows.map((win) => {
            const app = visibleApps.find((a) => a.id === win.id);
            if (!app) return null;
            return (
              <OSWindow
                key={win.id}
                app={app}
                zIndex={win.zIndex}
                isMaximized={win.isMaximized}
                isFocused={win.zIndex === highestZ}
                initialOffset={win.offset}
                constraintsRef={desktopAreaRef}
                onFocus={() => openOrFocusApp(win.id)}
                onClose={() => closeWindow(win.id)}
                onToggleMaximize={() => toggleMaximize(win.id)}
              >
                {renderAppContent(win.id)}
              </OSWindow>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Floating Bottom Dock */}
      <div className="fixed bottom-3 inset-x-0 z-30 md:z-50 flex justify-center px-3 pointer-events-none">
        <nav
          aria-label="Application Dock"
          className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-3 py-2 rounded-3xl os-glass border border-white/80 shadow-dock max-w-full overflow-x-auto"
        >
          {visibleApps.map((app) => {
            const isOpen = windows.some((w) => w.id === app.id);
            return (
              <motion.button
                key={app.id}
                type="button"
                onClick={() => openOrFocusApp(app.id)}
                whileHover={reducedMotion ? undefined : { y: -7, scale: 1.12 }}
                whileTap={reducedMotion ? undefined : { scale: 0.94 }}
                aria-label={`Open ${app.label}`}
                title={app.label}
                className="relative flex flex-col items-center shrink-0 p-1 rounded-2xl"
              >
                <div
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shadow-sm ${app.iconBgClass}`}
                >
                  {React.cloneElement(app.icon as React.ReactElement, {
                    className: 'w-5 h-5',
                  })}
                </div>
                {/* Open window indicator dot */}
                <span
                  className={`mt-1 w-1.5 h-1.5 rounded-full transition-opacity ${
                    isOpen ? `${app.dotColorClass} opacity-100` : 'opacity-0'
                  }`}
                />
              </motion.button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
