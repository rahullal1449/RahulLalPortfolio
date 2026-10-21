import React, { useState } from 'react';
import { 
  Layers, 
  FolderGit2, 
  CheckCircle, 
  Play
} from 'lucide-react';
import { projectsData } from '@/data/projects.data';
import { ProjectItem } from '@/types';
import { ProjectDetailModal } from '@/components/modals/ProjectDetailModal';
import { Button } from '@/components/ui/Button';

export const ProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const categories = ['All', 'Full Stack', 'AI & Computer Vision', 'Competitive Tech'];

  const filteredProjects = projectsData.filter((project) => {
    if (selectedCategory === 'All') return true;
    return project.category === selectedCategory;
  });

  return (
    <section 
      id="projects" 
      className="relative py-24 bg-[#05070c] border-t border-slate-800/80 cyber-grid-bg"
      aria-label="Featured Projects"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-neon-blue/10 border border-neon-blue/20 text-neon-blue-light text-xs font-mono uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Case Studies // プロジェクト</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Engineered Software Projects
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Real implementations featuring verified full-stack integrations, computer vision pipelines, and competitive coding platforms.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center gap-2 mb-12 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-neon-blue to-neon-violet text-white shadow-cyber-glow-blue font-semibold'
                  : 'bg-surface/60 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="glass-panel rounded-2xl border border-slate-800/90 overflow-hidden flex flex-col justify-between hover:border-slate-700 hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Card Header & Visual Badge */}
              <div className="p-6 pb-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-surface border border-slate-700 text-neon-cyan">
                    {project.category}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-950/60 border border-emerald-700/40 text-emerald-300">
                    {project.status}
                  </span>
                </div>

                <div className="flex items-baseline justify-between">
                  <h3 className="text-xl font-display font-bold text-white group-hover:text-neon-cyan transition-colors">
                    {project.title}
                  </h3>
                  {project.kanjiSub && (
                    <span className="text-xs font-display text-slate-500 font-medium">
                      {project.kanjiSub}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-xs font-medium text-neon-blue-light">
                  {project.tagline}
                </p>

                <p className="mt-3 text-xs text-slate-300 leading-relaxed line-clamp-3">
                  {project.problem}
                </p>

                {/* Verified Core Feature Preview */}
                <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-1.5">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Verified Capabilities:</div>
                  {project.verifiedFeatures.slice(0, 2).map((vf, idx) => (
                    <div key={idx} className="flex items-start gap-1.5 text-xs text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{vf}</span>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-light/40 border border-slate-700/60 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-6 pt-3 border-t border-slate-800/60 bg-surface/30 flex items-center justify-between gap-3">
                <Button
                  size="sm"
                  variant="outline"
                  icon={<Play className="w-3.5 h-3.5 text-neon-cyan" />}
                  onClick={() => setActiveProject(project)}
                  className="w-full text-xs font-medium"
                >
                  Inspect Case Study
                </Button>

                {project.githubUrl ? (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="shrink-0">
                    <Button size="sm" variant="secondary" icon={<FolderGit2 className="w-3.5 h-3.5" />} aria-label={`View ${project.title} GitHub repo`}>
                      Repo
                    </Button>
                  </a>
                ) : (
                  <Button
                    size="sm"
                    variant="ghost"
                    icon={<FolderGit2 className="w-3.5 h-3.5" />}
                    onClick={() => setActiveProject(project)}
                    title="Configured in repository"
                    aria-label={`View ${project.title} repository details`}
                  >
                    Repo
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Case Study Modal */}
      <ProjectDetailModal
        project={activeProject}
        isOpen={Boolean(activeProject)}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
};
