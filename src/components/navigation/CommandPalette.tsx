import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Terminal, 
  FileText, 
  FolderGit2, 
  Mail, 
  Compass, 
  Sparkles, 
  Volume2, 
  X,
  GraduationCap,
  Briefcase,
  Layers,
  Cpu
} from 'lucide-react';
import { profileConfig } from '@/config/profile.config';
import { soundService } from '@/services/sound.service';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Navigation' | 'Actions' | 'Settings';
  icon: React.ReactNode;
  action: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenResumeModal: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onOpenResumeModal,
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const scrollToSection = (id: string) => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const copyEmail = () => {
    onClose();
    if (profileConfig.socials.email) {
      navigator.clipboard.writeText(profileConfig.socials.email);
      alert(`Email copied to clipboard: ${profileConfig.socials.email}`);
    } else {
      alert("Email is currently configured in profile.config.ts as placeholder. You can reach out via the contact form below.");
    }
  };

  const commands: CommandItem[] = [
    {
      id: 'nav-hero',
      title: 'Home // Landing Gateway',
      subtitle: 'Return to the 3D cinematic hero gateway',
      category: 'Navigation',
      icon: <Terminal className="w-4 h-4 text-neon-blue" />,
      action: () => scrollToSection('hero'),
    },
    {
      id: 'nav-about',
      title: 'About // Professional Profile',
      subtitle: 'Background, Chitkara University, and technical goals',
      category: 'Navigation',
      icon: <Sparkles className="w-4 h-4 text-neon-violet" />,
      action: () => scrollToSection('about'),
    },
    {
      id: 'nav-skills',
      title: 'Skills // Technical Arsenal',
      subtitle: 'Languages, React, Node, AI/CV, databases & core CS',
      category: 'Navigation',
      icon: <Cpu className="w-4 h-4 text-neon-cyan" />,
      action: () => scrollToSection('skills'),
    },
    {
      id: 'nav-projects',
      title: 'Projects // Case Studies',
      subtitle: 'Explore ResQFood AI, SignBridge AI, CodeArena',
      category: 'Navigation',
      icon: <Layers className="w-4 h-4 text-amber-400" />,
      action: () => scrollToSection('projects'),
    },
    {
      id: 'nav-experience',
      title: 'Experience // Verified Timeline',
      subtitle: 'Academic and engineering milestones',
      category: 'Navigation',
      icon: <Briefcase className="w-4 h-4 text-emerald-400" />,
      action: () => scrollToSection('experience'),
    },
    {
      id: 'nav-education',
      title: 'Education // Chitkara University',
      subtitle: 'B.E. Computer Science Engineering (CGPA: 8.78)',
      category: 'Navigation',
      icon: <GraduationCap className="w-4 h-4 text-indigo-400" />,
      action: () => scrollToSection('education'),
    },
    {
      id: 'nav-world',
      title: 'The World // Future Game Preview',
      subtitle: 'Explore the future playable browser game architecture',
      category: 'Navigation',
      icon: <Compass className="w-4 h-4 text-pink-400" />,
      action: () => scrollToSection('world'),
    },
    {
      id: 'nav-contact',
      title: 'Contact // Direct Dispatch',
      subtitle: 'Send a message or explore contact options',
      category: 'Navigation',
      icon: <Mail className="w-4 h-4 text-sky-400" />,
      action: () => scrollToSection('contact'),
    },
    {
      id: 'action-resume',
      title: 'Resume // View & Download',
      subtitle: 'Inspect or download Rahul Lal’s verified resume PDF',
      category: 'Actions',
      icon: <FileText className="w-4 h-4 text-neon-cyan" />,
      action: () => {
        onClose();
        onOpenResumeModal();
      },
    },
    {
      id: 'action-github',
      title: 'GitHub // Repositories',
      subtitle: profileConfig.socials.github ? 'Visit official GitHub profile' : 'Configured in profile.config.ts',
      category: 'Actions',
      icon: <FolderGit2 className="w-4 h-4 text-slate-300" />,
      action: () => {
        onClose();
        if (profileConfig.socials.github) {
          window.open(profileConfig.socials.github, '_blank', 'noopener,noreferrer');
        } else {
          alert('GitHub URL is currently empty in src/config/profile.config.ts. Update with your real username when ready.');
        }
      },
    },
    {
      id: 'action-email-copy',
      title: 'Contact // Copy Email Address',
      subtitle: profileConfig.socials.email || 'Copy verified email',
      category: 'Actions',
      icon: <Mail className="w-4 h-4 text-sky-300" />,
      action: copyEmail,
    },
    {
      id: 'action-sound-toggle',
      title: 'Audio // Toggle Cyber Sound Synthesizer',
      subtitle: soundService.getEnabled() ? 'Currently Active (Click to mute)' : 'Currently Muted (Click to enable)',
      category: 'Settings',
      icon: <Volume2 className="w-4 h-4 text-purple-400" />,
      action: () => {
        const nextState = !soundService.getEnabled();
        soundService.setEnabled(nextState);
        onClose();
      },
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.subtitle.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    } else {
      if (dialogRef.current?.open) {
        dialogRef.current.close();
      }
    }
  }, [isOpen]);

  // Handle keyboard navigation inside command palette
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      soundService.playHover();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      soundService.playHover();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action();
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 m-0 w-full h-full bg-transparent p-4 flex items-center justify-center backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        // Fallback for click outside modal content as per modern web guidance
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div 
        className="w-full max-w-xl glass-panel-glow bg-[#080d1a]/95 rounded-2xl border border-slate-700/60 shadow-2xl overflow-hidden flex flex-col text-slate-200 animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Search Input */}
        <div className="flex items-center px-4 py-3 border-b border-slate-800 bg-surface/50 gap-3">
          <Search className="w-5 h-5 text-neon-cyan shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder="Type a command or jump to section... (e.g. 'projects', 'resume')"
            className="w-full bg-transparent border-none text-slate-100 placeholder:text-slate-500 focus:outline-none text-sm font-sans"
            aria-label="Command search"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
            aria-label="Close command palette"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-slate-800/40">
          {filteredCommands.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-500 font-mono">
              [ NO_COMMAND_FOUND: "{query}" ]
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={cmd.id}
                  onClick={() => cmd.action()}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
                    isSelected
                      ? 'bg-neon-blue/20 text-white border-l-2 border-neon-cyan pl-3 shadow-[0_0_15px_rgba(0,112,243,0.2)]'
                      : 'text-slate-300 hover:bg-surface-light/40'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2 rounded-lg bg-surface/80 border border-slate-700/50 ${isSelected ? 'text-neon-cyan' : ''}`}>
                      {cmd.icon}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-medium tracking-wide truncate">
                        {cmd.title}
                      </div>
                      <div className="text-xs text-slate-400 truncate">
                        {cmd.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest px-2 py-0.5 rounded bg-slate-800/40 shrink-0 ml-2">
                    {cmd.category}
                  </span>
                </div>
              );
            })
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="px-4 py-2 border-t border-slate-800/80 bg-surface/30 flex items-center justify-between text-[11px] text-slate-400 font-mono">
          <div className="flex items-center gap-3">
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">↑↓</kbd> Navigate</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">↵</kbd> Execute</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">ESC</kbd> Close</span>
          </div>
          <span className="text-neon-cyan/70">RL_SYS // v2026</span>
        </div>
      </div>
    </dialog>
  );
};
