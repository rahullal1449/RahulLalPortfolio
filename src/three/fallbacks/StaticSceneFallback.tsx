import React from 'react';

export const StaticSceneFallback: React.FC = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#05070c]">
      {/* Radial atmospheric glows */}
      <div 
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full blur-[140px] opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0, 112, 243, 0.4) 0%, rgba(139, 92, 246, 0.25) 50%, transparent 70%)',
        }}
      />
      
      {/* Cyber Grid Plane */}
      <div 
        className="absolute bottom-0 inset-x-0 h-[65vh] opacity-25"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(56, 189, 248, 0.2) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(139, 92, 246, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          transform: 'perspective(600px) rotateX(65deg)',
          transformOrigin: 'bottom center',
          maskImage: 'linear-gradient(to top, rgba(0,0,0,1) 10%, transparent 90%)',
          WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,1) 10%, transparent 90%)',
        }}
      />

      {/* Futuristic Gateway Silhouette */}
      <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center pointer-events-none">
        <div className="relative w-64 h-80 border border-neon-blue/20 rounded-t-full flex items-center justify-center shadow-[0_0_50px_rgba(0,112,243,0.15)]">
          <div className="w-48 h-64 border border-neon-violet/30 rounded-t-full flex items-center justify-center">
            <div className="w-32 h-44 border border-neon-cyan/40 rounded-t-full flex items-center justify-center">
              <div className="w-16 h-24 bg-gradient-to-t from-neon-blue/20 via-neon-violet/20 to-transparent blur-md" />
            </div>
          </div>
          {/* Decorative Torii Beam Highlights */}
          <div className="absolute -top-3 w-80 h-1.5 bg-gradient-to-r from-transparent via-neon-cyan/60 to-transparent rounded-full shadow-[0_0_12px_#00f5ff]" />
          <div className="absolute top-2 w-72 h-0.5 bg-gradient-to-r from-transparent via-neon-violet/50 to-transparent rounded-full" />
        </div>
      </div>

      {/* Japanese atmospheric watermark */}
      <div className="absolute top-24 right-12 text-white/5 font-display text-8xl font-black select-none pointer-events-none hidden md:block">
        未来都市
      </div>

      {/* Restrained Vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#05070c] via-transparent to-[#05070c]/70 pointer-events-none" />
    </div>
  );
};
