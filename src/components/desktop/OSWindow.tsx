import React, { useEffect, useState } from 'react';
import { motion, useDragControls } from 'framer-motion';
import { X, Maximize2, Minimize2 } from 'lucide-react';
import { AppDefinition } from './appRegistry';
import { springTransition, useReducedMotion } from '@/utils/motion';

interface OSWindowProps {
  app: AppDefinition;
  zIndex: number;
  isMaximized: boolean;
  isFocused: boolean;
  initialOffset: { x: number; y: number };
  constraintsRef: React.RefObject<HTMLDivElement>;
  onFocus: () => void;
  onClose: () => void;
  onToggleMaximize: () => void;
  children: React.ReactNode;
}

export const OSWindow: React.FC<OSWindowProps> = ({
  app,
  zIndex,
  isMaximized,
  isFocused,
  initialOffset,
  constraintsRef,
  onFocus,
  onClose,
  onToggleMaximize,
  children,
}) => {
  const dragControls = useDragControls();
  const reducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    setIsDesktop(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-label={`${app.label} window`}
      aria-modal="false"
      drag={isDesktop && !isMaximized}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      dragConstraints={constraintsRef}
      initial={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 16 }}
      transition={reducedMotion ? { duration: 0.1 } : springTransition}
      onPointerDown={onFocus}
      style={{
        zIndex,
        ...(isDesktop && !isMaximized
          ? {
              left: initialOffset.x,
              top: initialOffset.y,
            }
          : {}),
      }}
      className={`flex flex-col bg-panel border border-ink/15 overflow-hidden ${
        isFocused ? 'shadow-window-active' : 'shadow-window'
      } ${
        isMaximized || !isDesktop
          ? 'fixed inset-x-0 top-12 bottom-0 md:inset-3 md:top-14 md:bottom-20 md:rounded-2xl z-40'
          : 'fixed w-[min(760px,90vw)] max-h-[74vh] rounded-2xl'
      }`}
    >
      {/* Colored Title Bar */}
      <div
        onPointerDown={(e) => {
          onFocus();
          if (isDesktop && !isMaximized) {
            dragControls.start(e);
          }
        }}
        onDoubleClick={isDesktop ? onToggleMaximize : undefined}
        className={`flex items-center justify-between px-4 py-2.5 select-none shrink-0 ${
          app.titleBarClass
        } ${isDesktop && !isMaximized ? 'cursor-grab active:cursor-grabbing' : ''}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="p-1 rounded-lg bg-white/20 shrink-0">
            {React.cloneElement(app.icon as React.ReactElement, { className: 'w-4 h-4' })}
          </span>
          <span className="font-heading font-bold text-sm truncate">{app.label}</span>
          <span className="hidden sm:inline text-[11px] font-mono opacity-80 truncate">
            — {app.shortDesc}
          </span>
        </div>

        <div
          className="flex items-center gap-1.5 shrink-0"
          onPointerDown={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onToggleMaximize}
            aria-label={isMaximized ? `Restore ${app.label}` : `Maximize ${app.label}`}
            className="hidden md:inline-flex p-1.5 rounded-lg bg-white/15 hover:bg-white/30 transition-colors"
            title={isMaximized ? 'Restore window' : 'Maximize window'}
          >
            {isMaximized ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${app.label}`}
            className="inline-flex p-1.5 rounded-lg bg-white/15 hover:bg-coral hover:text-white transition-colors"
            title="Close (Esc)"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Scrollable App Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-panel">{children}</div>
    </motion.div>
  );
};
