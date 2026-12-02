import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Play,
  X,
  ArrowRight,
  Zap,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio.data';
import { ProjectItem } from '@/types';

interface ProjectsAppProps {
  selectedSkill: string | null;
  onClearSkill: () => void;
}

function projectMatchesSkill(project: ProjectItem, skillName: string): boolean {
  const lowerSkill = skillName.toLowerCase();
  const groupSkill = portfolioData.skills
    .flatMap((g) => g.skills)
    .find((s) => s.name.toLowerCase() === lowerSkill);

  const tokens = groupSkill ? groupSkill.matchTokens : [lowerSkill];
  const haystack = [
    ...project.techStack.map((t) => t.toLowerCase()),
    ...project.skillKeywords.map((k) => k.toLowerCase()),
  ];

  return tokens.some((token) =>
    haystack.some((item) => item.includes(token) || token.includes(item))
  );
}

export const ProjectsApp: React.FC<ProjectsAppProps> = ({ selectedSkill, onClearSkill }) => {
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [openDemoId, setOpenDemoId] = useState<string | null>(null);

  // Interactive demo simulation states
  const [resqState, setResqState] = useState<'Available' | 'Claimed' | 'Dispatched'>('Available');
  const [gesture, setGesture] = useState<string>('Thumbs Up');
  const [arenaOutput, setArenaOutput] = useState<string | null>(null);

  const categories = [
    'All',
    'Full Stack',
    'AI & Computer Vision',
    'IoT & Embedded AI',
    'Competitive Tech',
  ];

  const filteredProjects = portfolioData.projects.filter((project) => {
    const matchesCat = categoryFilter === 'All' || project.category === categoryFilter;
    const matchesSkill = !selectedSkill || projectMatchesSkill(project, selectedSkill);
    return matchesCat && matchesSkill;
  });

  return (
    <div className="space-y-5 text-ink">
      {/* Skill Filter Banner (when clicked from Skills app) */}
      {selectedSkill && (
        <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl bg-violet-soft border border-violet/30 text-xs">
          <div className="flex items-center gap-2 font-semibold text-ink">
            <Sparkles className="w-4 h-4 text-violet" />
            <span>
              Filtered by skill: <span className="font-mono text-violet">{selectedSkill}</span>
            </span>
          </div>
          <button
            type="button"
            onClick={onClearSkill}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-ink/15 text-ink hover:bg-ink hover:text-white transition-colors font-medium"
          >
            <X className="w-3.5 h-3.5" />
            Clear Filter
          </button>
        </div>
      )}

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              categoryFilter === cat
                ? 'bg-violet text-white shadow-sm'
                : 'bg-white border border-ink/12 text-ink/75 hover:text-ink hover:border-ink/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Empty match notice */}
      {filteredProjects.length === 0 ? (
        <div className="p-8 rounded-2xl bg-white border border-ink/10 text-center space-y-3">
          <p className="text-sm font-semibold text-ink">
            No listed projects specifically highlight "{selectedSkill}" yet.
          </p>
          <p className="text-xs text-ink/65">
            This skill is part of Rahul&apos;s verified engineering stack across coursework and practice.
          </p>
          <button
            type="button"
            onClick={() => {
              onClearSkill();
              setCategoryFilter('All');
            }}
            className="px-4 py-2 rounded-xl bg-blue text-white text-xs font-semibold hover:opacity-95"
          >
            Show All Projects
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredProjects.map((project) => {
            const isDemoOpen = openDemoId === project.id;
            return (
              <article
                key={project.id}
                className="p-5 rounded-2xl bg-white border border-ink/10 shadow-sm space-y-4"
              >
                {/* Header */}
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-heading font-extrabold text-ink">
                        {project.title}
                      </h3>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-violet-soft text-violet font-semibold">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-mint-soft text-ink font-medium border border-mint/40">
                        {project.status}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-blue mt-1">{project.tagline}</p>
                  </div>

                  {/* Links: hidden cleanly if empty */}
                  <div className="flex items-center gap-2">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue text-white text-xs font-semibold hover:opacity-90"
                      >
                        Demo <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-ink text-white text-xs font-semibold hover:opacity-90"
                      >
                        <FolderGit2 className="w-3.5 h-3.5" /> GitHub
                      </a>
                    )}
                  </div>
                </div>

                {/* Problem / Solution / Result */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-coral-soft/60 border border-coral/20 space-y-1">
                    <div className="font-mono font-bold text-[10px] uppercase tracking-wider text-coral">
                      Problem
                    </div>
                    <p className="text-ink/80 leading-relaxed">{project.problem}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-blue-soft/60 border border-blue/20 space-y-1">
                    <div className="font-mono font-bold text-[10px] uppercase tracking-wider text-blue">
                      Solution
                    </div>
                    <p className="text-ink/80 leading-relaxed">{project.solution}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-mint-soft/60 border border-mint/30 space-y-1">
                    <div className="font-mono font-bold text-[10px] uppercase tracking-wider text-ink">
                      Result
                    </div>
                    <p className="text-ink/80 leading-relaxed">{project.result}</p>
                  </div>
                </div>

                {/* Verified features */}
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-ink/55 font-semibold">
                    Implemented Features
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {project.verifiedFeatures.map((feat) => (
                      <div key={feat} className="flex items-start gap-1.5 text-xs text-ink/80">
                        <CheckCircle2 className="w-3.5 h-3.5 text-mint shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack & Interactive Preview Toggle */}
                <div className="pt-2 border-t border-ink/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-panel border border-ink/12 font-mono text-[11px] text-ink/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.demoType !== 'none' && (
                    <button
                      type="button"
                      onClick={() => setOpenDemoId(isDemoOpen ? null : project.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-soft text-violet border border-violet/25 text-xs font-semibold hover:bg-violet hover:text-white transition-colors"
                    >
                      <Play className="w-3.5 h-3.5" />
                      {isDemoOpen ? 'Hide Workflow Preview' : 'Interactive Workflow'}
                    </button>
                  )}
                </div>

                {/* Embedded Interactive Architecture Preview */}
                {isDemoOpen && (
                  <div className="p-4 rounded-xl bg-ink text-white space-y-3 text-xs">
                    {project.architectureFlow && (
                      <div className="font-mono text-[11px] text-mint">
                        &gt; {project.architectureFlow}
                      </div>
                    )}

                    {project.demoType === 'interactive-network' && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-white/10">
                          <div>
                            <div className="text-[10px] font-mono text-white/60">DONOR LISTING</div>
                            <div className="font-semibold">45 Fresh Meals</div>
                          </div>
                          <ArrowRight className="w-4 h-4 text-mint" />
                          <div>
                            <div className="text-[10px] font-mono text-white/60">LIFECYCLE STATE</div>
                            <div className="font-bold text-sun">{resqState}</div>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {(['Available', 'Claimed', 'Dispatched'] as const).map((s) => (
                            <button
                              key={s}
                              type="button"
                              onClick={() => setResqState(s)}
                              className={`px-3 py-1 rounded-lg text-xs font-medium ${
                                resqState === s ? 'bg-mint text-ink font-bold' : 'bg-white/10 text-white hover:bg-white/20'
                              }`}
                            >
                              Set: {s}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.demoType === 'vision-pipeline' && (
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-lg bg-white/10 font-mono">
                          <span>Selected Gesture: <strong className="text-mint">{gesture}</strong></span>
                          <span className="text-sun">21 Landmarks Normalized</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {['Thumbs Up', 'Open Palm', 'Peace / V-Sign', 'Closed Fist'].map((g) => (
                            <button
                              key={g}
                              type="button"
                              onClick={() => setGesture(g)}
                              className={`px-3 py-1 rounded-lg text-xs font-medium ${
                                gesture === g ? 'bg-sun text-ink font-bold' : 'bg-white/10 text-white hover:bg-white/20'
                              }`}
                            >
                              {g}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.demoType === 'code-arena-sim' && (
                      <div className="space-y-2.5">
                        <pre className="p-3 rounded-lg bg-black/30 font-mono text-[11px] overflow-x-auto text-mint">
{`function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (seen.has(target - nums[i])) return [seen.get(target - nums[i]), i];
    seen.set(nums[i], i);
  }
}`}
                        </pre>
                        <div className="flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              setArenaOutput('Sample Check: [0, 1] verified • O(n) Hash Map')
                            }
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue text-white font-semibold hover:opacity-90"
                          >
                            <Zap className="w-3.5 h-3.5" /> Run Sample Test
                          </button>
                          {arenaOutput && <span className="font-mono text-mint">{arenaOutput}</span>}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
