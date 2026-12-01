import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ZoomIntro } from '@/components/intro/ZoomIntro';
import { DesktopOS } from '@/components/desktop/DesktopOS';
import { SimpleView } from '@/components/simple/SimpleView';
import { ResumeTailorStudio } from '@/components/studio/ResumeTailorStudio';
import { useReducedMotion } from '@/utils/motion';

type ViewMode = 'intro' | 'desktop' | 'simple' | 'studio';

function isTailorQueryActive(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('tailor') === '1' || params.get('tailor') === 'true';
}

export const App: React.FC = () => {
  const [mode, setMode] = useState<ViewMode>(() =>
    isTailorQueryActive() ? 'studio' : 'intro'
  );
  const [lastAnimatedMode, setLastAnimatedMode] = useState<'intro' | 'desktop'>('intro');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [mode]);

  // Private shortcut Ctrl/Cmd + Shift + T to enter/exit Resume Tailor Studio
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        setMode((prev) => (prev === 'studio' ? lastAnimatedMode : 'studio'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lastAnimatedMode]);

  const handleEnterDesktop = () => {
    setLastAnimatedMode('desktop');
    setMode('desktop');
  };

  const handleExitToIntro = () => {
    setLastAnimatedMode('intro');
    setMode('intro');
  };

  const handleSwitchSimple = (from: 'intro' | 'desktop') => {
    setLastAnimatedMode(from);
    setMode('simple');
  };

  const handleReturnAnimated = () => {
    setMode(lastAnimatedMode);
  };

  const handleExitStudio = () => {
    if (typeof window !== 'undefined' && isTailorQueryActive()) {
      const url = new URL(window.location.href);
      url.searchParams.delete('tailor');
      window.history.replaceState({}, '', url.pathname + url.search + url.hash);
    }
    setMode(lastAnimatedMode);
  };

  return (
    <div className="min-h-screen bg-panel text-ink font-sans">
      <a
        href="#app-root-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-blue focus:text-white focus:font-semibold focus:text-xs"
      >
        Skip to main content
      </a>

      <div id="app-root-content">
        <AnimatePresence mode="wait">
          {mode === 'intro' && (
            <motion.div
              key="intro"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ZoomIntro
                onEnterDesktop={handleEnterDesktop}
                onSwitchSimpleView={() => handleSwitchSimple('intro')}
              />
            </motion.div>
          )}

          {mode === 'desktop' && (
            <motion.div
              key="desktop"
              initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.28 }}
            >
              <DesktopOS
                onExitToIntro={handleExitToIntro}
                onSwitchSimpleView={() => handleSwitchSimple('desktop')}
              />
            </motion.div>
          )}

          {mode === 'simple' && (
            <motion.div
              key="simple"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.22 }}
            >
              <SimpleView onSwitchAnimatedView={handleReturnAnimated} />
            </motion.div>
          )}

          {mode === 'studio' && (
            <motion.div
              key="studio"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ResumeTailorStudio onExitStudio={handleExitStudio} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
