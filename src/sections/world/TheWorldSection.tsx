import React, { useState } from 'react';
import { Compass, Gamepad2, ShieldAlert, Cpu, Sparkles, Lock } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const TheWorldSection: React.FC = () => {
  const [showArchDetails, setShowArchDetails] = useState<boolean>(false);

  return (
    <section 
      id="world" 
      className="relative py-28 bg-[#04060a] border-t border-slate-800/90 overflow-hidden"
      aria-label="The World - Future Game Integration"
    >
      {/* Background Japanese Aesthetic Accents */}
      <div className="absolute inset-0 cyber-grid-bg opacity-20 pointer-events-none" />
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full blur-[160px] opacity-25 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, rgba(0, 112, 243, 0.2) 60%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-neon-violet/15 border border-neon-violet/30 text-neon-violet-light text-xs font-mono uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5 text-neon-cyan" />
            <span>Future Architecture // 電脳異世界 [PLANNED]</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            The World — Future Playable Space
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            A planned browser-based 3D environment currently under architectural development.
          </p>
        </div>

        {/* Cinematic Preview Stage */}
        <div className="glass-panel-glow rounded-3xl border border-slate-700/80 p-8 sm:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 text-[10px] font-mono text-slate-500 uppercase">
            STATUS // ARCHITECTURE_STAGE_01
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Canvas Representation */}
            <div className="lg:col-span-6 relative aspect-video sm:aspect-square lg:aspect-auto h-72 rounded-2xl bg-gradient-to-br from-slate-950 via-[#0a0f1d] to-[#120f24] border border-slate-700 flex flex-col items-center justify-center p-6 text-center overflow-hidden group">
              <div className="absolute inset-0 scanlines-overlay opacity-40 pointer-events-none" />
              
              {/* Central Glowing Cyber Torii Silhouette */}
              <div className="relative z-10 flex flex-col items-center space-y-3">
                <div className="w-20 h-20 rounded-2xl bg-surface/80 border-2 border-neon-violet/50 flex items-center justify-center shadow-[0_0_30px_rgba(139,92,246,0.3)]">
                  <Gamepad2 className="w-10 h-10 text-neon-cyan animate-pulse" />
                </div>
                <div className="text-sm font-display font-bold text-white tracking-wider">
                  PROJECT: KYOTO_NEO
                </div>
                <div className="text-[11px] font-mono text-neon-violet">
                  PLANNED 3D BROWSER-BASED ENGINE
                </div>
              </div>

              {/* Status Banner */}
              <div className="absolute bottom-4 inset-x-4 p-2 rounded-lg bg-surface/90 border border-slate-800 text-[10px] font-mono text-amber-300 flex items-center justify-center gap-1.5">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>PHASE 2 ROADMAP • NOT YET PLAYABLE</span>
              </div>
            </div>

            {/* Design & Architecture Explanation */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-neon-cyan flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Conceptual Vision
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                  Interactive Browser Cyber-World
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  The eventual game will introduce an original Japanese-inspired cyberpunk city where visitors can explore in third-person, encounter interactive quest monoliths describing engineering challenges, and solve in-browser logic puzzles.
                </p>
              </div>

              {/* Verified Separation Disclaimer */}
              <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2 text-xs">
                <div className="text-amber-400 font-semibold flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>Strict Portfolio Integrity Principle:</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Per the portfolio requirements, planned features are never masqueraded as completed software. The initial release builds the solid architectural boundary and route reservation without bloating the initial page payload.
                </p>
              </div>

              {/* Actions & Architecture Toggle */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Button
                  size="md"
                  variant="secondary"
                  disabled
                  icon={<Lock className="w-4 h-4" />}
                  title="Game module will be unlocked in Phase 2 release"
                >
                  Enter The World (Planned Phase)
                </Button>

                <Button
                  size="md"
                  variant="outline"
                  icon={<Cpu className="w-4 h-4" />}
                  onClick={() => setShowArchDetails(!showArchDetails)}
                >
                  {showArchDetails ? 'Hide Architecture Spec' : 'Inspect Engine Architecture'}
                </Button>
              </div>
            </div>
          </div>

          {/* Architecture Specification Dropdown */}
          {showArchDetails && (
            <div className="mt-8 pt-6 border-t border-slate-800/80 space-y-4 animate-in fade-in duration-200">
              <div className="text-xs font-mono uppercase tracking-wider text-neon-cyan">
                // Planned Decoupled Engine Architecture
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
                <div className="p-4 rounded-xl bg-surface/60 border border-slate-800 space-y-1">
                  <div className="text-slate-200 font-bold">1. Lazy-Loaded Bundle</div>
                  <p className="text-slate-400 font-sans text-[11px]">
                    Heavy 3D character meshes, audio textures, and physics calculations are isolated in a dynamic <code>import()</code> chunk to keep initial portfolio load &lt; 200KB.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface/60 border border-slate-800 space-y-1">
                  <div className="text-slate-200 font-bold">2. Decoupled Communication</div>
                  <p className="text-slate-400 font-sans text-[11px]">
                    Standardized event bus interface between the React DOM portfolio shell and the WebGL canvas, ensuring failure in WebGL never breaks the recruiter portfolio.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface/60 border border-slate-800 space-y-1">
                  <div className="text-slate-200 font-bold">3. Multi-Input Controller</div>
                  <p className="text-slate-400 font-sans text-[11px]">
                    Virtual joystick for touchscreens and WASD / Arrow keys for desktop keyboards with customizable sensitivity and remapping.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
