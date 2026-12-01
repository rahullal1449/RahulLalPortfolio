import React, { useState, useRef, useEffect } from 'react';
import { portfolioData } from '@/data/portfolio.data';

interface TerminalEntry {
  id: number;
  command: string;
  lines: { text: string; tone?: 'normal' | 'accent' | 'mint' | 'sun' | 'coral' }[];
}

const COMMAND_LIST = ['help', 'about', 'projects', 'skills', 'whoami', 'clear'] as const;

export const TerminalApp: React.FC = () => {
  const { profile, projects, skills } = portfolioData;
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 0,
      command: 'welcome',
      lines: [
        { text: `Rahul Lal OS Terminal // ${profile.branch}`, tone: 'mint' },
        { text: 'Type "help" or click a command chip below to inspect verified data.', tone: 'normal' },
      ],
    },
  ]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);

    if (cmd === 'clear') {
      setEntries([]);
      setInput('');
      return;
    }

    let lines: TerminalEntry['lines'] = [];

    switch (cmd) {
      case 'help':
        lines = [
          { text: 'Available commands:', tone: 'sun' },
          { text: '  help      — list available commands', tone: 'normal' },
          { text: '  whoami    — short identity summary', tone: 'normal' },
          { text: '  about     — academic background & bio', tone: 'normal' },
          { text: '  projects  — list verified software builds', tone: 'normal' },
          { text: '  skills    — list technical skill groups', tone: 'normal' },
          { text: '  clear     — clear terminal output', tone: 'normal' },
        ];
        break;
      case 'whoami':
        lines = [
          { text: `${profile.name} (${profile.initials})`, tone: 'mint' },
          { text: `${profile.role}`, tone: 'accent' },
          { text: `Objective: ${profile.careerObjective}`, tone: 'normal' },
        ];
        break;
      case 'about':
        lines = [
          { text: `${profile.name} — ${profile.branch}`, tone: 'mint' },
          { text: `College: ${profile.college} (${profile.period})`, tone: 'sun' },
          { text: `Level:   ${profile.level} | CGPA: ${profile.cgpa}`, tone: 'accent' },
          { text: `Bio:     ${profile.bio}`, tone: 'normal' },
        ];
        break;
      case 'projects':
        lines = [
          { text: `Verified Projects (${projects.length}):`, tone: 'sun' },
          ...projects.flatMap((p) => [
            { text: `• ${p.title} [${p.category}] — ${p.status}`, tone: 'mint' as const },
            { text: `  ${p.tagline}`, tone: 'normal' as const },
            { text: `  Stack: ${p.techStack.join(', ')}`, tone: 'accent' as const },
          ]),
        ];
        break;
      case 'skills':
        lines = [
          { text: `Technical Skill Groups (${skills.length}):`, tone: 'sun' },
          ...skills.map((g) => ({
            text: `• ${g.title}: ${g.skills.map((s) => s.name).join(', ')}`,
            tone: 'normal' as const,
          })),
        ];
        break;
      default:
        lines = [
          {
            text: `Command not found: "${cmd}". Type "help" to see supported commands.`,
            tone: 'coral',
          },
        ];
    }

    setEntries((prev) => [...prev, { id: Date.now() + Math.random(), command: cmd, lines }]);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInput('');
      }
    }
  };

  const toneColor = {
    normal: 'text-white/85',
    accent: 'text-[#8ea2ff]',
    mint: 'text-mint',
    sun: 'text-sun',
    coral: 'text-coral',
  };

  return (
    <div
      className="rounded-2xl bg-ink text-white font-mono text-xs p-4 min-h-[320px] flex flex-col justify-between shadow-inner"
      onClick={() => inputRef.current?.focus()}
    >
      <div className="space-y-3 overflow-y-auto max-h-[340px] pr-1">
        {/* Quick clickable commands */}
        <div className="flex flex-wrap items-center gap-1.5 pb-2 border-b border-white/10">
          {COMMAND_LIST.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                executeCommand(cmd);
              }}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-blue text-white/90 text-[11px] transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output history */}
        <div className="space-y-3">
          {entries.map((entry) => (
            <div key={entry.id} className="space-y-1">
              {entry.command !== 'welcome' && (
                <div className="flex items-center gap-2 text-mint">
                  <span className="text-sun">rahul@desktop:~$</span>
                  <span className="text-white">{entry.command}</span>
                </div>
              )}
              {entry.lines.map((line, i) => (
                <div key={i} className={`leading-relaxed whitespace-pre-wrap ${toneColor[line.tone || 'normal']}`}>
                  {line.text}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div ref={bottomRef} />
      </div>

      {/* Prompt input */}
      <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center gap-2">
        <span className="text-sun shrink-0">rahul@desktop:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="type 'help'..."
          aria-label="Terminal command input"
          className="w-full bg-transparent text-white placeholder:text-white/35 focus:outline-none"
        />
      </div>
    </div>
  );
};
