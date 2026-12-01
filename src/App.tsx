import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ZoomIntro } from '@/components/intro/ZoomIntro';
import { DesktopOS } from '@/components/desktop/DesktopOS';
import { SimpleView } from '@/components/simple/SimpleView';
import { useReducedMotion } from '@/utils/motion';

type ViewMode = 'intro' | 'desktop' | 'simple';

export const App: React.FC = () => {
  const [mode, setMode] = useState<ViewMode>('intro');
  const [lastAnimatedMode, setLastAnimatedMode] = useState<'intro' | 'desktop'>('intro');
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [mode]);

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
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;
