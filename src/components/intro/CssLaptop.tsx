import React from 'react';
import { portfolioData } from '@/data/portfolio.data';
import { ProfileAvatar } from '@/components/ui/ProfileAvatar';

export const CssLaptop: React.FC = () => {
  const { profile } = portfolioData;

  return (
    <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[430px] select-none" aria-hidden="true">
      {/* Soft ambient glow under laptop */}
      <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-blue/25 via-violet/25 to-mint/25 blur-2xl pointer-events-none" />

      {/* Laptop Lid / Display */}
      <div className="relative rounded-t-2xl sm:rounded-t-3xl bg-ink p-2 sm:p-3 shadow-window border border-white/20">
        {/* Webcam Notch Dot */}
        <div className="mx-auto mb-1.5 flex items-center justify-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
          <span className="w-2 h-2 rounded-full bg-mint/80 ring-2 ring-mint/20" />
        </div>

        {/* Laptop Screen Interior Preview (Mini OS Preview) */}
        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden os-wallpaper dot-pattern border border-white/15 flex flex-col justify-between p-2.5 sm:p-3.5">
          {/* Mini Top Bar */}
          <div className="flex items-center justify-between px-2.5 py-0.5 rounded-full bg-white/75 backdrop-blur-md text-[9px] sm:text-[10px] font-mono text-ink border border-ink/10">
            <span className="font-bold">{profile.name} OS</span>
            <span className="text-blue font-semibold">v2026</span>
          </div>

          {/* Center Welcome Card Inside Screen */}
          <div className="mx-auto my-auto px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-2xl bg-white/88 backdrop-blur-md border border-ink/10 shadow-soft text-center flex flex-col items-center">
            <ProfileAvatar size="xs" fallbackToInitials={false} className="mb-1" />
            <div className="text-[8px] sm:text-[9px] font-mono uppercase tracking-wider text-violet font-semibold">
              Scroll to Zoom In
            </div>
            <div className="text-xs sm:text-sm font-heading font-extrabold text-ink">
              Welcome inside
            </div>
            <div className="mt-1 flex items-center justify-center gap-1">
              <span className="w-2 h-2 rounded-full bg-blue" />
              <span className="w-2 h-2 rounded-full bg-violet" />
              <span className="w-2 h-2 rounded-full bg-mint" />
              <span className="w-2 h-2 rounded-full bg-sun" />
              <span className="w-2 h-2 rounded-full bg-coral" />
            </div>
          </div>

          {/* Mini Dock */}
          <div className="mx-auto flex items-center gap-1.5 px-2.5 py-1 rounded-2xl bg-white/80 backdrop-blur-md border border-ink/10 shadow-sm">
            <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-md bg-blue" />
            <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-md bg-violet" />
            <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-md bg-mint" />
            <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-md bg-sun" />
            <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-md bg-coral" />
          </div>
        </div>
      </div>

      {/* Laptop Base / Hinge & Keyboard Deck */}
      <div className="relative mx-auto w-[106%] -left-[3%] h-3.5 sm:h-4 rounded-b-2xl bg-gradient-to-b from-[#2a2760] to-ink shadow-xl border-t border-white/15 flex items-center justify-center">
        {/* Trackpad indentation notch */}
        <div className="w-16 sm:w-24 h-1.5 rounded-full bg-white/20" />
      </div>
    </div>
  );
};
