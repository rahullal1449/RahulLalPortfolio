import React, { useState, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Terminal, 
  FileText, 
  Sparkles, 
  Layers, 
  GraduationCap, 
  Briefcase, 
  Mail, 
  Compass,
  Cpu
} from 'lucide-react';
import { SoundToggle } from '@/components/sound/SoundToggle';
import { Button } from '@/components/ui/Button';

interface NavbarProps {
  onOpenCommandPalette: () => void;
  onOpenResumeModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenCommandPalette,
  onOpenResumeModal,
}) => {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const navLinks = [
    { id: 'hero', label: 'Home', icon: <Terminal className="w-4 h-4" /> },
    { id: 'about', label: 'About', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'skills', label: 'Skills', icon: <Cpu className="w-4 h-4" /> },
    { id: 'projects', label: 'Projects', icon: <Layers className="w-4 h-4" /> },
    { id: 'experience', label: 'Timeline', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'education', label: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'world', label: 'The World', icon: <Compass className="w-4 h-4 text-neon-cyan" /> },
    { id: 'contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Detect current section in view
      const sections = navLinks.map((l) => l.id);
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3 bg-[#05070c]/85 backdrop-blur-md border-b border-slate-800/80 shadow-2xl'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Monogram */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan rounded-lg"
            aria-label="Rahul Lal Portfolio - Go to top"
          >
            <div className="relative w-9 h-9 rounded-lg bg-surface-light/80 border border-slate-700/80 flex items-center justify-center font-display font-black text-sm text-neon-cyan shadow-[0_0_15px_rgba(0,245,255,0.2)] group-hover:border-neon-cyan/50 transition-colors">
              RL
              <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-neon-cyan rounded-full animate-ping" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-sm tracking-wide text-slate-100 group-hover:text-neon-cyan transition-colors">
                RAHUL LAL
              </span>
              <span className="text-[10px] font-mono text-slate-400 -mt-1 tracking-widest uppercase">
                SDE // CSE
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav 
            className="hidden lg:flex items-center gap-1 glass-panel px-3 py-1.5 rounded-full border border-slate-800 shadow-glass-edge"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`relative px-3 py-1.5 text-xs font-medium rounded-full transition-all duration-200 ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-surface-light/40'
                  }`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {isActive && (
                    <span className="absolute inset-0 bg-gradient-to-r from-neon-blue/30 to-neon-violet/30 rounded-full border border-neon-cyan/40 -z-10 shadow-[0_0_12px_rgba(0,112,243,0.3)]" />
                  )}
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action Hub: Cmd+K, Sound, Resume, Menu */}
          <div className="flex items-center gap-2.5">
            {/* Quick Command Palette Button */}
            <button
              onClick={onOpenCommandPalette}
              className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg glass-panel border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700 text-xs font-mono transition-colors"
              aria-label="Open command search palette (Cmd + K)"
              title="Quick Command Search (Cmd + K)"
            >
              <Terminal className="w-3.5 h-3.5 text-neon-cyan" />
              <span className="hidden md:inline">Cmd+K</span>
            </button>

            {/* Sound Synthesizer Toggle */}
            <SoundToggle />

            {/* Resume Button */}
            <Button
              size="sm"
              variant="outline"
              icon={<FileText className="w-3.5 h-3.5" />}
              onClick={onOpenResumeModal}
              className="hidden sm:inline-flex"
            >
              Resume
            </Button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-surface/60 border border-slate-800 text-slate-300 hover:text-white"
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-down HUD Drawer */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-x-0 top-16 z-30 lg:hidden p-4 bg-[#080d1a]/95 backdrop-blur-xl border-b border-slate-800 shadow-2xl animate-in slide-in-from-top-4 duration-200"
          role="dialog"
          aria-label="Mobile navigation"
        >
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`w-full flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-neon-blue/20 text-neon-cyan border-l-4 border-neon-cyan pl-3 font-semibold'
                      : 'text-slate-300 hover:bg-surface-light/40'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {link.icon}
                    <span>{link.label}</span>
                  </div>
                  {isActive && <span className="text-[10px] font-mono text-neon-cyan uppercase">ACTIVE</span>}
                </button>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
            <Button
              size="sm"
              variant="outline"
              className="w-full"
              icon={<Terminal className="w-3.5 h-3.5" />}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommandPalette();
              }}
            >
              Search (Cmd+K)
            </Button>
            <Button
              size="sm"
              variant="primary"
              className="w-full"
              icon={<FileText className="w-3.5 h-3.5" />}
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResumeModal();
              }}
            >
              View Resume
            </Button>
          </div>
        </div>
      )}
    </>
  );
};
