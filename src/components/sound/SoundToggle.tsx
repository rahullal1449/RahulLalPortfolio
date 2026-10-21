import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundService } from '@/services/sound.service';

export const SoundToggle: React.FC = () => {
  const [enabled, setEnabled] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.3);
  const [showVolumeSlider, setShowVolumeSlider] = useState<boolean>(false);

  useEffect(() => {
    setEnabled(soundService.getEnabled());
    setVolume(soundService.getVolume());
  }, []);

  const toggleSound = () => {
    const nextState = !enabled;
    setEnabled(nextState);
    soundService.setEnabled(nextState);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    soundService.setVolume(val);
  };

  return (
    <div 
      className="relative flex items-center"
      onMouseEnter={() => setShowVolumeSlider(true)}
      onMouseLeave={() => setShowVolumeSlider(false)}
    >
      <button
        onClick={toggleSound}
        className={`p-2 rounded-lg border transition-all duration-200 flex items-center justify-center ${
          enabled
            ? 'bg-neon-blue/15 border-neon-cyan/40 text-neon-cyan shadow-[0_0_12px_rgba(0,245,255,0.25)]'
            : 'bg-surface/50 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
        }`}
        aria-label={enabled ? 'Mute audio' : 'Enable atmospheric sound effects'}
        title={enabled ? 'Sound ON (Click to mute)' : 'Sound OFF (Click to enable synth audio)'}
      >
        {enabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      </button>

      {/* Volume Slider Popout */}
      {showVolumeSlider && enabled && (
        <div 
          className="absolute right-0 top-full mt-2 p-2.5 glass-panel rounded-lg shadow-xl border border-slate-700/60 flex items-center gap-2 z-50 animate-fade-in"
          role="region"
          aria-label="Audio volume control"
        >
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">Vol</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolumeChange}
            className="w-20 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
            aria-label="Volume level"
          />
          <span className="text-[10px] font-mono text-neon-cyan w-6 text-right">
            {Math.round(volume * 100)}%
          </span>
        </div>
      )}
    </div>
  );
};
