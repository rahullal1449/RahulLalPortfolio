import React, { useState, useMemo } from 'react';
import { Search, Cpu, Check } from 'lucide-react';
import { skillGroups } from '@/data/skills.data';

export const SkillsSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Filter skills based on search query and category
  const filteredGroups = useMemo(() => {
    return skillGroups
      .map((group) => {
        const matchesCategory = selectedCategory === 'all' || group.id === selectedCategory;
        if (!matchesCategory) return null;

        const filteredSkills = group.skills.filter(
          (skill) =>
            skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            skill.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            group.title.toLowerCase().includes(searchQuery.toLowerCase())
        );

        if (filteredSkills.length === 0) return null;

        return {
          ...group,
          skills: filteredSkills,
        };
      })
      .filter(Boolean) as typeof skillGroups;
  }, [searchQuery, selectedCategory]);

  return (
    <section 
      id="skills" 
      className="relative py-24 bg-[#05070c] border-t border-slate-800/80"
      aria-label="Skills & Technical Arsenal"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Arsenal // スキル</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Engineering & Technical Skills
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Verified software competencies categorized across languages, frameworks, AI/CV pipelines, and core computer science fundamentals.
          </p>
        </div>

        {/* Filter Bar: Quick Search + Category Tabs */}
        <div className="mb-10 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search skills (e.g. 'React', 'OpenCV', 'SQL')..."
                className="w-full pl-9 pr-4 py-2 bg-surface/70 border border-slate-700/80 rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-neon-cyan transition-colors"
                aria-label="Search skills"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-300"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Total Count Telemetry */}
            <div className="text-xs font-mono text-slate-400">
              SHOWING: <span className="text-neon-cyan font-bold">{filteredGroups.reduce((acc, g) => acc + g.skills.length, 0)}</span> VERIFIED SKILLS
            </div>
          </div>

          {/* Category Pill Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-neon-blue text-white shadow-cyber-glow-blue'
                  : 'bg-surface/60 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              All Categories
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                onClick={() => setSelectedCategory(group.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-colors flex items-center gap-1.5 ${
                  selectedCategory === group.id
                    ? 'bg-neon-blue text-white shadow-cyber-glow-blue'
                    : 'bg-surface/60 border border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>{group.title}</span>
                <span className="text-[10px] opacity-60 font-mono">({group.skills.length})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Skill Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group) => (
            <div
              key={group.id}
              className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-all group"
            >
              <div>
                {/* Group Header */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-neon-cyan" />
                    <h3 className="font-display font-bold text-sm tracking-wide text-slate-100">
                      {group.title}
                    </h3>
                  </div>
                  <span className="text-xs font-display text-slate-500 font-medium">
                    {group.kanji}
                  </span>
                </div>

                <p className="text-xs text-slate-400 mb-4 leading-relaxed">
                  {group.description}
                </p>

                {/* Skills List */}
                <div className="space-y-2">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2.5 rounded-xl bg-surface/40 border border-slate-800/80 flex items-center justify-between group/item hover:border-neon-cyan/40 hover:bg-surface/80 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-neon-cyan shrink-0" />
                        <span className="text-xs font-semibold text-slate-200 group-hover/item:text-neon-cyan transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 text-right truncate max-w-[130px]">
                        {skill.category}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Group Footer Tag */}
              <div className="mt-5 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>VERIFIED_STACK</span>
                <span>{group.skills.length} ITEMS</span>
              </div>
            </div>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="py-16 text-center text-slate-400 font-mono text-xs">
            [ NO_SKILLS_MATCHING: "{searchQuery}" ]
          </div>
        )}
      </div>
    </section>
  );
};
