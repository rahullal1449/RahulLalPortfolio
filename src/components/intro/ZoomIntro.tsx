import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, MotionValue } from 'framer-motion';
import { ArrowDown, Monitor, LayoutList, Sparkles, ChevronRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolio.data';
import { CssLaptop } from './CssLaptop';
import { ProfileAvatar } from '@/components/ui/ProfileAvatar';
import { useReducedMotion } from '@/utils/motion';

interface ZoomIntroProps {
  onEnterDesktop: () => void;
  onSwitchSimpleView: () => void;
}

interface TunnelFrame {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  accentHex: string;
  bgTintClass: string;
  borderClass: string;
  badgeClass: string;
  highlights: string[];
  range: [number, number];
}

const TunnelFrameCard: React.FC<{
  frame: TunnelFrame;
  scrollProgress: MotionValue<number>;
}> = ({ frame, scrollProgress }) => {
  const [start, end] = frame.range;
  const mid = (start + end) / 2;

  const opacity = useTransform(
    scrollProgress,
    [start, start + 0.04, mid, end - 0.04, end],
    [0, 1, 1, 1, 0]
  );
  const scale = useTransform(scrollProgress, [start, mid, end], [0.55, 1, 2.05]);

  return (
    <motion.div
      style={{ opacity, scale }}
      className="absolute inset-0 flex items-center justify-center p-4 pointer-events-none will-change-transform"
    >
      <div
        className={`relative w-full max-w-xl rounded-3xl p-6 sm:p-8 bg-panel/95 backdrop-blur-xl border-2 ${frame.borderClass} shadow-window`}
        style={{
          boxShadow: `0 0 60px -10px ${frame.accentHex}55, 0 24px 60px -14px rgba(20,18,58,0.28)`,
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold uppercase tracking-wider ${frame.badgeClass}`}
          >
            {frame.label}
          </span>
          <span className="font-mono text-[11px] text-ink/45">FRAME // {frame.id.toUpperCase()}</span>
        </div>

        <div className="flex items-center gap-3.5">
          {frame.id === 'about' && <ProfileAvatar size="md" fallbackToInitials={false} />}
          <div>
            <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-ink">
              {frame.title}
            </h3>
            <p className="mt-1 text-sm text-ink/75">{frame.subtitle}</p>
          </div>
        </div>

        <div className={`mt-4 p-4 rounded-2xl ${frame.bgTintClass} space-y-2`}>
          {frame.highlights.map((item) => (
            <div key={item} className="flex items-center gap-2 text-xs sm:text-sm font-medium text-ink">
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: frame.accentHex }}
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export const ZoomIntro: React.FC<ZoomIntroProps> = ({
  onEnterDesktop,
  onSwitchSimpleView,
}) => {
  const { profile, projects, skills, experience } = portfolioData;
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);
  const [portalActive, setPortalActive] = useState(false);
  const enteredRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    enteredRef.current = false;
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    setPercent(Math.round(latest * 100));
    setPortalActive(latest >= 0.86);
    if (latest >= 0.96 && !enteredRef.current && !reducedMotion) {
      enteredRef.current = true;
      onEnterDesktop();
    }
  });

  // Hero -> Laptop Zoom transforms
  const heroTextOpacity = useTransform(scrollYProgress, [0, 0.14], [1, 0]);
  const heroTextY = useTransform(scrollYProgress, [0, 0.14], [0, -50]);
  const laptopScale = useTransform(scrollYProgress, [0, 0.18, 0.34], [1, 1.35, 3.6]);
  const laptopOpacity = useTransform(scrollYProgress, [0, 0.24, 0.34], [1, 1, 0]);

  // Final Desktop Portal emergence
  const portalOpacity = useTransform(scrollYProgress, [0.85, 0.96], [0, 1]);
  const portalScale = useTransform(scrollYProgress, [0.85, 0.98], [0.85, 1]);

  const frames: TunnelFrame[] = [
    {
      id: 'about',
      label: '01 / About',
      title: `${profile.name} — ${profile.branch}`,
      subtitle: `${profile.college} • ${profile.period}`,
      accentHex: '#4f6bff',
      bgTintClass: 'bg-blue-soft/80',
      borderClass: 'border-blue',
      badgeClass: 'bg-blue text-white',
      highlights: [
        `${profile.level} • CGPA ${profile.cgpa}`,
        `Targeting ${profile.careerObjective}`,
      ],
      range: [0.28, 0.43],
    },
    {
      id: 'skills',
      label: '02 / Skills',
      title: `${skills.length} Core Engineering Domains`,
      subtitle: 'Languages, Full-Stack Web, Databases & Computer Vision',
      accentHex: '#2fd6a3',
      bgTintClass: 'bg-mint-soft/80',
      borderClass: 'border-mint',
      badgeClass: 'bg-mint text-ink',
      highlights: [
        'Java • JavaScript • Python • C • SQL',
        'React.js • Node.js • Express.js • OpenCV • MediaPipe',
      ],
      range: [0.40, 0.55],
    },
    {
      id: 'projects',
      label: '03 / Projects',
      title: `${projects.length} Integrated Software Builds`,
      subtitle: 'Practical engineering from food-rescue to computer vision & coding battles',
      accentHex: '#9b5cff',
      bgTintClass: 'bg-violet-soft/80',
      borderClass: 'border-violet',
      badgeClass: 'bg-violet text-white',
      highlights: projects.map((p) => `${p.title} — ${p.category}`),
      range: [0.52, 0.67],
    },
    {
      id: 'experience',
      label: '04 / Experience',
      title: `${experience.length} Verified Milestones`,
      subtitle: 'Academic progression, architectures & algorithmic foundations',
      accentHex: '#ffc145',
      bgTintClass: 'bg-sun-soft/90',
      borderClass: 'border-sun',
      badgeClass: 'bg-sun text-ink',
      highlights: [
        'B.E. Computer Science Engineering (2024 – 2028)',
        'Full-Stack & AI/CV Product Implementations (2025 – Present)',
      ],
      range: [0.64, 0.79],
    },
    {
      id: 'contact',
      label: '05 / Contact',
      title: 'Let’s Build Something Impactful',
      subtitle: 'Open to Software Development Engineer & Intern conversations',
      accentHex: '#ff6b6b',
      bgTintClass: 'bg-coral-soft/85',
      borderClass: 'border-coral',
      badgeClass: 'bg-coral text-white',
      highlights: [
        'Direct Contact Form inside Desktop OS',
        'Resume Viewer & Interactive Terminal ready inside',
      ],
      range: [0.76, 0.90],
    },
  ];

  // Reduced motion view: immediate static hero without scroll-tunnel
  if (reducedMotion) {
    return (
      <section className="min-h-screen os-wallpaper dot-pattern flex flex-col items-center justify-center px-4 py-12 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="flex flex-col items-center gap-4">
            <ProfileAvatar size="hero" fallbackToInitials={false} eager />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 border border-ink/12 text-xs font-mono text-ink shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-blue" />
              <span>{profile.college} • CGPA {profile.cgpa}</span>
            </div>
          </div>

          <h1 className="text-4xl sm:text-6xl font-heading font-extrabold tracking-tight animate-gradient-text">
            {profile.name}
          </h1>

          <p className="text-base sm:text-lg text-ink/80 max-w-2xl mx-auto leading-relaxed">
            {profile.tagline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onEnterDesktop}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue to-violet text-white font-semibold text-sm shadow-window hover:opacity-95 transition-opacity"
            >
              <Monitor className="w-4 h-4" />
              Enter my desktop
            </button>
            <button
              type="button"
              onClick={onSwitchSimpleView}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white border border-ink/15 text-ink font-semibold text-sm shadow-sm hover:border-blue transition-colors"
            >
              <LayoutList className="w-4 h-4" />
              Simple view
            </button>
          </div>

          <div className="pt-6">
            <CssLaptop />
          </div>
        </div>
      </section>
    );
  }

  return (
    <div ref={containerRef} className="relative h-[440vh] w-full">
      {/* Top Scroll Progress Bar */}
      <div className="fixed top-0 inset-x-0 z-40 pointer-events-none">
        <div className="h-1.5 w-full bg-ink/10">
          <motion.div
            className="h-full bg-gradient-to-r from-blue via-violet to-coral origin-left"
            style={{ scaleX: scrollYProgress }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 pt-3 flex items-center justify-between gap-2 pointer-events-auto">
          <div className="px-2.5 sm:px-3 py-1 rounded-full os-glass border border-ink/10 text-[10px] sm:text-[11px] font-mono text-ink shadow-sm whitespace-nowrap">
            <span className="hidden sm:inline">ZOOM PROGRESS: </span>
            <span className="sm:hidden">ZOOM: </span>
            <strong className="text-blue">{percent}%</strong>
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onSwitchSimpleView}
              className="px-2.5 sm:px-3 py-1.5 rounded-full os-glass border border-ink/15 text-[11px] sm:text-xs font-semibold text-ink hover:border-blue transition-colors shadow-sm whitespace-nowrap"
            >
              Simple view
            </button>
            <button
              type="button"
              onClick={onEnterDesktop}
              className="inline-flex items-center gap-1 px-3 sm:px-3.5 py-1.5 rounded-full bg-ink text-white text-[11px] sm:text-xs font-semibold hover:bg-blue transition-colors shadow-sm whitespace-nowrap"
            >
              Enter desktop <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Viewport Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden os-wallpaper dot-pattern flex flex-col items-center justify-center px-4">
        {/* Hero Content & Laptop Stage */}
        <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center pt-12 sm:pt-14">
          <motion.div
            style={{ opacity: heroTextOpacity, y: heroTextY }}
            className="space-y-2.5 sm:space-y-3.5 mb-4 sm:mb-6 will-change-transform flex flex-col items-center"
          >
            <ProfileAvatar size="hero" fallbackToInitials={false} eager />

            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 border border-ink/12 text-[11px] sm:text-xs font-mono text-ink shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-violet shrink-0" />
              <span>{profile.branch} • {profile.college}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold tracking-tight animate-gradient-text leading-[1.06]">
              {profile.name}
            </h1>

            <p className="text-xs sm:text-base text-ink/80 max-w-xl mx-auto leading-relaxed px-2">
              {profile.tagline}
            </p>

            {/* Primary Intro Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-0.5">
              <button
                type="button"
                onClick={onEnterDesktop}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl bg-gradient-to-r from-blue to-violet text-white font-semibold text-xs sm:text-sm shadow-window hover:scale-[1.02] active:scale-[0.98] transition-transform"
              >
                <Monitor className="w-4 h-4" />
                Enter my desktop
              </button>
              <button
                type="button"
                onClick={onSwitchSimpleView}
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-2xl bg-white/90 border border-ink/15 text-ink font-semibold text-xs sm:text-sm shadow-soft hover:border-blue hover:scale-[1.02] active:scale-[0.98] transition-all"
              >
                <LayoutList className="w-4 h-4 text-blue" />
                Simple view
              </button>
            </div>
          </motion.div>

          {/* CSS-built Laptop zooming on scroll */}
          <motion.div
            style={{ scale: laptopScale, opacity: laptopOpacity }}
            className="w-full will-change-transform origin-center"
          >
            <CssLaptop />
          </motion.div>

          {/* Subtle scroll prompt */}
          <motion.div
            style={{ opacity: heroTextOpacity }}
            className="mt-3 sm:mt-4 flex items-center gap-2 text-[11px] sm:text-xs font-mono text-ink/60"
          >
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-blue" />
            <span>Scroll to zoom through into my desktop</span>
          </motion.div>
        </div>

        {/* Glowing Colored Tunnel Frames */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          {frames.map((frame) => (
            <TunnelFrameCard key={frame.id} frame={frame} scrollProgress={scrollYProgress} />
          ))}
        </div>

        {/* Final Desktop Boot Gate */}
        <motion.div
          style={{ opacity: portalOpacity, scale: portalScale }}
          className={`absolute inset-0 z-30 flex items-center justify-center p-4 ${
            portalActive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="p-8 rounded-3xl os-glass border-2 border-blue/40 shadow-window text-center space-y-3">
            <div className="text-xs font-mono uppercase tracking-widest text-blue font-bold">
              Booting Workspace
            </div>
            <h2 className="text-3xl font-heading font-extrabold text-ink">
              Welcome inside
            </h2>
            <button
              type="button"
              onClick={onEnterDesktop}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue to-violet text-white text-sm font-semibold shadow-soft"
            >
              Launch Desktop OS
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
