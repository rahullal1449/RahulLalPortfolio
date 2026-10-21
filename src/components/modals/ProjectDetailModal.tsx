import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  Layers, 
  Cpu, 
  ExternalLink, 
  FolderGit2, 
  CheckCircle, 
  Clock, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Play
} from 'lucide-react';
import { ProjectItem } from '@/types';
import { Button } from '@/components/ui/Button';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  isOpen,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeTab, setActiveTab] = useState<'case-study' | 'interactive' | 'roadmap'>('case-study');
  
  // Interactive states for project demo simulations
  const [resqStatus, setResqStatus] = useState<'available' | 'claimed' | 'dispatched'>('available');
  const [signGesture, setSignGesture] = useState<string>('Thumbs Up');
  const [isRecognizing, setIsRecognizing] = useState<boolean>(false);
  const [arenaSubmitting, setArenaSubmitting] = useState<boolean>(false);
  const [arenaResult, setArenaResult] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setActiveTab('case-study');
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    } else {
      if (dialogRef.current?.open) {
        dialogRef.current.close();
      }
    }
  }, [isOpen]);

  if (!project || !isOpen) return null;

  const simulateGestureRecognition = (gesture: string) => {
    setSignGesture(gesture);
    setIsRecognizing(true);
    setTimeout(() => {
      setIsRecognizing(false);
    }, 400);
  };

  const simulateCodeArenaRun = () => {
    setArenaSubmitting(true);
    setArenaResult(null);
    setTimeout(() => {
      setArenaSubmitting(false);
      setArenaResult('Passed 4/4 Test Cases • Runtime: 58ms • Memory: 42.1MB');
    }, 800);
  };

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 m-0 w-full h-full bg-transparent p-3 md:p-6 flex items-center justify-center backdrop:bg-black/85 backdrop:backdrop-blur-md"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
    >
      <div 
        className="w-full max-w-4xl max-h-[92vh] glass-panel-glow bg-[#080d1a]/95 rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col text-slate-200 animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-surface/70">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-neon-blue/20 text-neon-cyan border border-neon-cyan/30">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white tracking-wide">
                  {project.title}
                </h2>
                {project.kanjiSub && (
                  <span className="text-xs font-display text-neon-violet px-2 py-0.5 rounded bg-neon-violet/10 border border-neon-violet/20">
                    {project.kanjiSub}
                  </span>
                )}
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-700/40 text-emerald-300">
                  {project.status}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {project.tagline}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close project modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 px-6 pt-3 border-b border-slate-800/80 bg-surface/30">
          <button
            onClick={() => setActiveTab('case-study')}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 ${
              activeTab === 'case-study'
                ? 'border-neon-cyan text-neon-cyan bg-neon-cyan/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Architecture & Details
          </button>
          <button
            onClick={() => setActiveTab('interactive')}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 flex items-center gap-1.5 ${
              activeTab === 'interactive'
                ? 'border-neon-violet text-neon-violet bg-neon-violet/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Play className="w-3 h-3" /> Interactive Demo
          </button>
          <button
            onClick={() => setActiveTab('roadmap')}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 ${
              activeTab === 'roadmap'
                ? 'border-amber-400 text-amber-300 bg-amber-400/5'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Challenges & Next Phase
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm">
          {activeTab === 'case-study' && (
            <div className="space-y-6">
              {/* Problem & Value Proposition */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-surface/50 border border-slate-800 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-neon-cyan flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5" /> Problem Statement
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {project.problem}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-surface/50 border border-slate-800 space-y-2">
                  <div className="text-xs font-mono uppercase tracking-wider text-neon-violet flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Verified Solution
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Architecture Diagram Visualization */}
              {project.architectureDiagram && (
                <div className="p-4 rounded-xl bg-[#05070c] border border-slate-800 space-y-3">
                  <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center justify-between">
                    <span>// System Architecture Dataflow</span>
                    <span className="text-[10px] text-neon-cyan">INTEGRATED_PIPELINE</span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                    {project.architectureDiagram.nodes.map((node, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-lg bg-surface/80 border border-slate-700/60 flex flex-col justify-between text-center space-y-1 relative group"
                      >
                        <span className="text-[10px] font-mono uppercase text-slate-500">
                          Layer {i + 1}
                        </span>
                        <span className="text-xs font-medium text-slate-200">
                          {node.label}
                        </span>
                        <span className={`text-[9px] font-mono uppercase px-1.5 py-0.5 rounded ${
                          node.type === 'client' ? 'text-blue-300 bg-blue-950/60' :
                          node.type === 'server' ? 'text-purple-300 bg-purple-950/60' :
                          node.type === 'database' ? 'text-emerald-300 bg-emerald-950/60' :
                          'text-amber-300 bg-amber-950/60'
                        }`}>
                          {node.type}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="p-2.5 rounded bg-surface/40 text-[11px] font-mono text-slate-400 border border-slate-800/80">
                    <span className="text-neon-cyan">&gt; Flow:</span> {project.architectureDiagram.flow}
                  </div>
                </div>
              )}

              {/* Verified Features */}
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5" /> Actually Implemented & Verified Features
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {project.verifiedFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-surface/40 border border-slate-800 flex items-start gap-2.5 text-xs text-slate-300"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technology Stack Tags */}
              <div className="space-y-2">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" /> Technologies & Frameworks
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-surface/80 border border-slate-700 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'interactive' && (
            <div className="space-y-6">
              {project.demoType === 'interactive-network' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#05070c] border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-neon-cyan">// ResQFood Surplus Dispatch Simulator</span>
                      <span className="text-slate-400">STATE: {resqStatus.toUpperCase()}</span>
                    </div>

                    {/* Interactive dispatch flow representation */}
                    <div className="p-6 rounded-xl bg-surface/40 border border-slate-700/50 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 w-full md:w-1/3">
                        <div className="text-[10px] font-mono text-slate-400 uppercase">Donor Outlet</div>
                        <div className="text-sm font-semibold text-slate-200 mt-1">Campus Dining Hall A</div>
                        <div className="text-xs text-neon-cyan mt-1">45 Fresh Meals Available</div>
                      </div>

                      <div className="flex flex-col items-center gap-1">
                        <ArrowRight className="w-5 h-5 text-neon-cyan rotate-90 md:rotate-0" />
                        <span className="text-[10px] font-mono text-slate-400">REST API</span>
                      </div>

                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-700 w-full md:w-1/3">
                        <div className="text-[10px] font-mono text-slate-400 uppercase">Relief Partner</div>
                        <div className="text-sm font-semibold text-slate-200 mt-1">Local Community Care</div>
                        <div className="text-xs text-emerald-400 mt-1">
                          {resqStatus === 'available' ? 'Awaiting Claim' : resqStatus === 'claimed' ? 'Claim Confirmed' : 'Food Picked Up'}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-center gap-3 pt-2">
                      <Button
                        size="sm"
                        variant={resqStatus === 'available' ? 'primary' : 'secondary'}
                        onClick={() => setResqStatus('available')}
                      >
                        1. Reset Surplus Listing
                      </Button>
                      <Button
                        size="sm"
                        variant={resqStatus === 'claimed' ? 'primary' : 'secondary'}
                        onClick={() => setResqStatus('claimed')}
                      >
                        2. Simulate Partner Claim
                      </Button>
                      <Button
                        size="sm"
                        variant={resqStatus === 'dispatched' ? 'primary' : 'secondary'}
                        onClick={() => setResqStatus('dispatched')}
                      >
                        3. Mark Dispatched & Completed
                      </Button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 text-center font-mono">
                    * Simulates the verified MongoDB document status state machine implemented in the project.
                  </p>
                </div>
              )}

              {project.demoType === 'vision-pipeline' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#05070c] border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-neon-cyan">// MediaPipe 21-Landmark Gesture Evaluator</span>
                      <span className="text-neon-violet">STATUS: {isRecognizing ? 'COMPUTING...' : 'PREDICTED'}</span>
                    </div>

                    {/* Landmark skeleton simulator canvas */}
                    <div className="relative h-60 w-full rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 cyber-grid-bg opacity-30" />
                      
                      {/* SVG Synthetic 21-hand landmark geometry */}
                      <svg viewBox="0 0 300 200" className="w-56 h-48">
                        {/* Bones */}
                        <line x1="150" y1="180" x2="150" y2="130" stroke="#0070f3" strokeWidth="2" />
                        <line x1="150" y1="130" x2="110" y2="100" stroke="#0070f3" strokeWidth="2" />
                        <line x1="150" y1="130" x2="135" y2="70" stroke="#0070f3" strokeWidth="2" />
                        <line x1="150" y1="130" x2="155" y2="60" stroke="#0070f3" strokeWidth="2" />
                        <line x1="150" y1="130" x2="175" y2="75" stroke="#0070f3" strokeWidth="2" />
                        <line x1="150" y1="130" x2="195" y2="95" stroke="#0070f3" strokeWidth="2" />

                        {/* Finger segments */}
                        <line x1="110" y1="100" x2="95" y2="80" stroke="#38bdf8" strokeWidth="2" />
                        <line x1="135" y1="70" x2="135" y2="40" stroke="#38bdf8" strokeWidth="2" />
                        <line x1="155" y1="60" x2="155" y2="30" stroke="#38bdf8" strokeWidth="2" />
                        <line x1="175" y1="75" x2="175" y2="45" stroke="#38bdf8" strokeWidth="2" />
                        <line x1="195" y1="95" x2="200" y2="75" stroke="#38bdf8" strokeWidth="2" />

                        {/* Landmark joints */}
                        {[
                          [150, 180], [150, 130],
                          [110, 100], [95, 80],
                          [135, 70], [135, 40],
                          [155, 60], [155, 30],
                          [175, 75], [175, 45],
                          [195, 95], [200, 75]
                        ].map(([cx, cy], i) => (
                          <circle
                            key={i}
                            cx={cx}
                            cy={cy}
                            r="4"
                            fill="#00f5ff"
                            className={isRecognizing ? 'animate-ping' : ''}
                          />
                        ))}
                      </svg>

                      {/* Overlay telemetry */}
                      <div className="absolute bottom-3 left-3 bg-slate-900/90 px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-mono space-y-0.5">
                        <div className="text-slate-400">Classified: <span className="text-neon-cyan font-bold">{signGesture}</span></div>
                        <div className="text-slate-400">Model Confidence: <span className="text-emerald-400 font-bold">96.8%</span></div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                      {['Thumbs Up', 'Open Palm', 'Peace / V-Sign', 'Closed Fist'].map((g) => (
                        <Button
                          key={g}
                          size="sm"
                          variant={signGesture === g ? 'primary' : 'outline'}
                          onClick={() => simulateGestureRecognition(g)}
                        >
                          Select: {g}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 text-center font-mono">
                    * Displays the spatial coordinate extraction and normalized vector pipeline from Python/OpenCV/MediaPipe.
                  </p>
                </div>
              )}

              {project.demoType === 'code-arena-sim' && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-[#05070c] border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-neon-cyan">// CodeArena Battle-Room Session [ROOM_#402]</span>
                      <span className="text-emerald-400">2 PLAYERS CONNECTED</span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs space-y-2">
                      <div className="text-slate-400">// Challenge: Two Sum Problem (Optimized Hash Map)</div>
                      <pre className="text-slate-300 bg-slate-900/70 p-3 rounded-lg overflow-x-auto text-[11px] leading-relaxed">
{`function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`}
                      </pre>

                      <div className="flex items-center justify-between pt-2">
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={simulateCodeArenaRun}
                          disabled={arenaSubmitting}
                          icon={<Zap className="w-3.5 h-3.5" />}
                        >
                          {arenaSubmitting ? 'Evaluating Test Cases...' : 'Submit & Run Against Test Cases'}
                        </Button>
                      </div>

                      {arenaResult && (
                        <div className="p-3 rounded-lg bg-emerald-950/40 border border-emerald-800/50 text-emerald-300 text-xs animate-in fade-in">
                          ✓ {arenaResult}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'roadmap' && (
            <div className="space-y-6">
              {/* Technical Challenges Tackled */}
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-neon-cyan flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" /> Technical Challenges & Engineering Solutions
                </div>
                <div className="space-y-2.5">
                  {project.technicalChallenges.map((ch, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-surface/40 border border-slate-800 text-xs text-slate-300 leading-relaxed"
                    >
                      <span className="text-neon-blue font-mono font-bold mr-2">[0{idx + 1}]</span>
                      {ch}
                    </div>
                  ))}
                </div>
              </div>

              {/* What I Learned */}
              <div className="space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-neon-violet flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5" /> Key Engineering Takeaways
                </div>
                <div className="space-y-2.5">
                  {project.lessonsLearned.map((ls, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-surface/40 border border-slate-800 text-xs text-slate-300 leading-relaxed"
                    >
                      <span className="text-neon-violet font-mono font-bold mr-2">[0{idx + 1}]</span>
                      {ls}
                    </div>
                  ))}
                </div>
              </div>

              {/* Planned Next Phase Features (Separated) */}
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-800/30 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" /> Planned Next Phase Features (Not Yet Implemented)
                </div>
                <p className="text-xs text-slate-400">
                  Per the portfolio requirements, these are future engineering milestones and are not presented as completed features.
                </p>
                <div className="space-y-2">
                  {project.plannedFeatures.map((pf, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-300"
                    >
                      <span className="text-amber-400 font-mono shrink-0">&bull;</span>
                      <span>{pf}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Link Actions */}
        <div className="px-6 py-4 border-t border-slate-800 bg-surface/60 flex items-center justify-between text-xs font-mono">
          <div className="text-slate-400">
            PROJECT_ID: <span className="text-slate-200">{project.id}</span>
          </div>
          <div className="flex items-center gap-3">
            {project.githubUrl ? (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Button size="sm" variant="secondary" icon={<FolderGit2 className="w-4 h-4" />}>
                  Repository
                </Button>
              </a>
            ) : (
              <Button
                size="sm"
                variant="secondary"
                icon={<FolderGit2 className="w-4 h-4" />}
                onClick={() => alert(`GitHub repository link is configured in src/data/projects.data.ts for ${project.title}. Provide your repository URL when ready.`)}
              >
                GitHub Link
              </Button>
            )}

            {project.liveUrl ? (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <Button size="sm" variant="primary" icon={<ExternalLink className="w-4 h-4" />}>
                  Live Demo
                </Button>
              </a>
            ) : (
              <Button
                size="sm"
                variant="outline"
                icon={<ExternalLink className="w-4 h-4" />}
                onClick={() => alert(`Live deployment for ${project.title} will be configured when hosted on production.`)}
              >
                Live URL
              </Button>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
};
