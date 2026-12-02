import React, { useState } from 'react';
import {
  Sparkles,
  Printer,
  RotateCcw,
  LogOut,
  Wand2,
  ArrowUp,
  ArrowDown,
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  SlidersHorizontal,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio.data';
import {
  buildDefaultResumeDraft,
  tailorResumeLocally,
  tailorResumeWithAI,
  TailoredResumeDraft,
} from '@/utils/resumeTailor';

interface ResumeTailorStudioProps {
  onExitStudio: () => void;
}

const SAMPLE_JDS = [
  {
    label: 'Sample: Full-Stack SDE Intern',
    company: 'TechCorp',
    role: 'Software Development Engineer Intern',
    jd: 'Looking for an SDE Intern proficient in React.js, JavaScript, Node.js, Express.js, REST APIs, and MongoDB/SQL. Strong foundation in Data Structures & Algorithms, OOP, and Git required. Experience building end-to-end web apps is a plus.',
  },
  {
    label: 'Sample: AI & Computer Vision Intern',
    company: 'VisionLabs',
    role: 'Computer Vision & ML Intern',
    jd: 'Seeking an AI/CV Intern with Python, OpenCV, MediaPipe, and Machine Learning fundamentals. Experience with real-time hand-landmark processing, gesture recognition, coordinate normalization, and Scikit-Learn preferred.',
  },
];

export const ResumeTailorStudio: React.FC<ResumeTailorStudioProps> = ({ onExitStudio }) => {
  const { profile, experience, certificates } = portfolioData;

  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [jdText, setJdText] = useState('');
  const [draft, setDraft] = useState<TailoredResumeDraft>(() => buildDefaultResumeDraft());
  const [loadingAI, setLoadingAI] = useState(false);
  const [statusNotice, setStatusNotice] = useState<{
    tone: 'info' | 'success' | 'warn';
    text: string;
  } | null>(null);

  const handleAITailor = async () => {
    if (jdText.trim().length < 20) {
      setStatusNotice({
        tone: 'warn',
        text: 'Please paste a Job Description (at least 20 characters) before tailoring.',
      });
      return;
    }

    setLoadingAI(true);
    setStatusNotice(null);
    const res = await tailorResumeWithAI(company, role, jdText, draft.contactOverrides);
    setLoadingAI(false);

    if (res.status === 'success') {
      setDraft(res.draft);
      setStatusNotice({
        tone: 'success',
        text: 'AI tailored your summary, skill ordering, and project bullets strictly from your verified data!',
      });
    } else {
      // Automatically run deterministic keyword matcher as immediate helpful fallback
      const localDraft = tailorResumeLocally(company, role, jdText, draft.contactOverrides);
      setDraft(localDraft);
      setStatusNotice({
        tone: 'warn',
        text: `${res.error} Applied offline Smart Keyword Match so you can keep editing and exporting PDF right away.`,
      });
    }
  };

  const handleLocalMatch = () => {
    if (jdText.trim().length < 10) {
      setStatusNotice({
        tone: 'warn',
        text: 'Paste a Job Description first to match skills and reorder projects.',
      });
      return;
    }
    const localDraft = tailorResumeLocally(company, role, jdText, draft.contactOverrides);
    setDraft(localDraft);
    setStatusNotice({
      tone: 'info',
      text: 'Applied offline Smart Keyword Match! Skills and projects are ranked by JD relevance.',
    });
  };

  const handleReset = () => {
    setCompany('');
    setRole('');
    setJdText('');
    setDraft(buildDefaultResumeDraft());
    setStatusNotice({ tone: 'info', text: 'Reset to your General Base Resume.' });
  };

  const moveProject = (index: number, dir: -1 | 1) => {
    const nextIdx = index + dir;
    if (nextIdx < 0 || nextIdx >= draft.projects.length) return;
    const copy = [...draft.projects];
    [copy[index], copy[nextIdx]] = [copy[nextIdx], copy[index]];
    setDraft({ ...draft, projects: copy });
  };

  const toggleProject = (index: number) => {
    const copy = [...draft.projects];
    copy[index] = { ...copy[index], included: !copy[index].included };
    setDraft({ ...draft, projects: copy });
  };

  const updateProjectBullets = (index: number, rawLines: string) => {
    const copy = [...draft.projects];
    copy[index] = {
      ...copy[index],
      bullets: rawLines.split('\n').filter((l) => l.trim().length > 0),
    };
    setDraft({ ...draft, projects: copy });
  };

  const contactItems = [
    draft.contactOverrides.email,
    draft.contactOverrides.phone,
    draft.contactOverrides.github,
    draft.contactOverrides.linkedin,
  ].filter(Boolean);

  return (
    <div className="min-h-screen os-wallpaper dot-pattern text-ink">
      {/* Studio Top Bar (hidden in PDF print) */}
      <header className="sticky top-0 z-40 os-glass border-b border-ink/10 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="px-2 sm:px-2.5 py-1 rounded-full bg-violet text-white font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shrink-0">
              <span className="sm:hidden">Studio</span>
              <span className="hidden sm:inline">Private Studio</span>
            </span>
            <h1 className="font-heading font-bold text-xs sm:text-base text-ink truncate">
              <span className="sm:hidden">Resume Tailor</span>
              <span className="hidden sm:inline">Resume Tailor &amp; ATS PDF Exporter</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-ink/15 text-xs font-semibold text-ink hover:border-blue"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              General Base
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-blue to-violet text-white text-xs font-semibold shadow-soft hover:opacity-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Save as PDF</span>
            </button>
            <button
              type="button"
              onClick={onExitStudio}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ink text-white text-xs font-semibold hover:bg-coral transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Exit Studio</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start print:block print:p-0 print:max-w-none">
        {/* Left Column: JD Controls & Customization (hidden on print) */}
        <section className="lg:col-span-5 space-y-4 print:hidden">
          <div className="p-5 rounded-3xl bg-panel/95 border border-ink/12 shadow-soft space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-heading font-bold text-base text-ink">
                <SlidersHorizontal className="w-4 h-4 text-violet shrink-0" />
                1. Target Job Description
              </div>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-mint-soft text-ink font-bold border border-mint/40 whitespace-nowrap shrink-0">
                Match: {draft.atsMatchScore}%
              </span>
            </div>

            {/* Quick sample JD presets for testing */}
            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_JDS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setCompany(preset.company);
                    setRole(preset.role);
                    setJdText(preset.jd);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-blue-soft text-blue text-[11px] font-semibold hover:bg-blue hover:text-white transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label htmlFor="studio-company" className="text-xs font-semibold text-ink/80">
                  Company Name
                </label>
                <input
                  id="studio-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Razorpay, Google"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-ink/15 text-xs text-ink focus:outline-none focus:border-blue"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="studio-role" className="text-xs font-semibold text-ink/80">
                  Target Role
                </label>
                <input
                  id="studio-role"
                  type="text"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="e.g. SDE Intern"
                  className="w-full px-3 py-2 rounded-xl bg-white border border-ink/15 text-xs text-ink focus:outline-none focus:border-blue"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="studio-jd" className="text-xs font-semibold text-ink/80">
                Paste Job Description (JD)
              </label>
              <textarea
                id="studio-jd"
                rows={5}
                value={jdText}
                onChange={(e) => setJdText(e.target.value)}
                placeholder="Paste the company's job requirements / skills here..."
                className="w-full px-3 py-2 rounded-xl bg-white border border-ink/15 text-xs text-ink focus:outline-none focus:border-blue resize-y"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleAITailor}
                disabled={loadingAI}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue to-violet text-white text-xs font-bold shadow-sm hover:opacity-95 disabled:opacity-50"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {loadingAI ? 'Tailoring with Gemini...' : 'Tailor with AI (Gemini)'}
              </button>

              <button
                type="button"
                onClick={handleLocalMatch}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-mint text-ink text-xs font-bold hover:opacity-90"
              >
                <Wand2 className="w-3.5 h-3.5" />
                Smart Keyword Match
              </button>
            </div>

            {statusNotice && (
              <div
                className={`p-3 rounded-xl text-xs flex items-start gap-2 border ${
                  statusNotice.tone === 'success'
                    ? 'bg-mint-soft border-mint/40 text-ink'
                    : statusNotice.tone === 'warn'
                    ? 'bg-sun-soft border-sun/50 text-ink'
                    : 'bg-blue-soft border-blue/25 text-ink'
                }`}
              >
                {statusNotice.tone === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 text-mint shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-ink shrink-0 mt-0.5" />
                )}
                <span className="leading-relaxed">{statusNotice.text}</span>
              </div>
            )}

            {/* Missing Keywords Insight */}
            {draft.missingKeywords.length > 0 && (
              <div className="p-3.5 rounded-xl bg-coral-soft/70 border border-coral/25 space-y-1.5">
                <div className="text-[11px] font-mono font-bold uppercase text-coral">
                  JD Keywords Not in Verified Base Data
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {draft.missingKeywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded-md bg-white border border-coral/25 text-[11px] font-mono text-ink"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Manual Fine-Tuning Controls */}
          <div className="p-5 rounded-3xl bg-panel/95 border border-ink/12 shadow-soft space-y-4">
            <h2 className="font-heading font-bold text-sm text-ink">
              2. Fine-Tune Before Exporting PDF
            </h2>

            {/* Editable Summary */}
            <div className="space-y-1">
              <label htmlFor="studio-summary" className="text-xs font-semibold text-ink/80">
                Tailored Summary
              </label>
              <textarea
                id="studio-summary"
                rows={3}
                value={draft.summary}
                onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-white border border-ink/15 text-xs text-ink focus:outline-none focus:border-blue"
              />
            </div>

            {/* Optional Contact Line Overrides for PDF Export */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <input
                type="email"
                value={draft.contactOverrides.email}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contactOverrides: { ...draft.contactOverrides, email: e.target.value },
                  })
                }
                placeholder="Email for this PDF"
                className="px-3 py-2 rounded-xl bg-white border border-ink/15 text-ink focus:outline-none focus:border-blue"
              />
              <input
                type="text"
                value={draft.contactOverrides.phone}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contactOverrides: { ...draft.contactOverrides, phone: e.target.value },
                  })
                }
                placeholder="Phone (optional)"
                className="px-3 py-2 rounded-xl bg-white border border-ink/15 text-ink focus:outline-none focus:border-blue"
              />
              <input
                type="text"
                value={draft.contactOverrides.linkedin}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contactOverrides: { ...draft.contactOverrides, linkedin: e.target.value },
                  })
                }
                placeholder="LinkedIn URL (optional)"
                className="px-3 py-2 rounded-xl bg-white border border-ink/15 text-ink focus:outline-none focus:border-blue"
              />
              <input
                type="text"
                value={draft.contactOverrides.github}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contactOverrides: { ...draft.contactOverrides, github: e.target.value },
                  })
                }
                placeholder="GitHub URL"
                className="px-3 py-2 rounded-xl bg-white border border-ink/15 text-ink focus:outline-none focus:border-blue"
              />
            </div>

            {/* Project Reordering & Bullet Editor */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-ink/80">
                Projects Order & Bullets
              </div>
              {draft.projects.map((proj, idx) => (
                <div
                  key={proj.id}
                  className="p-3 rounded-xl bg-white border border-ink/12 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-heading font-bold text-xs text-ink">
                      {proj.title}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveProject(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move ${proj.title} up`}
                        className="p-1 rounded hover:bg-panel disabled:opacity-30"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveProject(idx, 1)}
                        disabled={idx === draft.projects.length - 1}
                        aria-label={`Move ${proj.title} down`}
                        className="p-1 rounded hover:bg-panel disabled:opacity-30"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleProject(idx)}
                        aria-label={proj.included ? `Hide ${proj.title}` : `Show ${proj.title}`}
                        className="p-1 rounded hover:bg-panel text-blue"
                      >
                        {proj.included ? (
                          <Eye className="w-3.5 h-3.5" />
                        ) : (
                          <EyeOff className="w-3.5 h-3.5 text-ink/40" />
                        )}
                      </button>
                    </div>
                  </div>
                  {proj.included && (
                    <textarea
                      rows={3}
                      value={proj.bullets.join('\n')}
                      onChange={(e) => updateProjectBullets(idx, e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-panel border border-ink/10 text-[11px] text-ink focus:outline-none focus:border-blue"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Right Column: Clean A4 ATS Printable Resume Sheet */}
        <section className="lg:col-span-7 print:w-full">
          <div
            id="printable-resume-sheet"
            className="bg-white text-[#111827] rounded-2xl border border-ink/12 shadow-window p-6 sm:p-10 space-y-5 print:shadow-none print:border-none print:p-0 print:rounded-none"
          >
            {/* Resume Header */}
            <div className="border-b-2 border-[#14123a] pb-3 text-center space-y-1">
              <h2 className="text-2xl sm:text-3xl font-heading font-extrabold tracking-tight text-[#14123a] uppercase">
                {profile.name}
              </h2>
              <div className="text-xs font-medium text-[#374151]">
                {draft.role || profile.careerObjective} • {profile.location}
              </div>
              {contactItems.length > 0 && (
                <div className="text-[11px] font-mono text-[#4f6bff] flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 pt-0.5">
                  {contactItems.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="space-y-1">
              <h3 className="text-xs font-heading font-extrabold uppercase tracking-wider text-[#14123a] border-b border-gray-200 pb-0.5">
                Summary
              </h3>
              <p className="text-xs leading-relaxed text-[#1f2937]">{draft.summary}</p>
            </div>

            {/* Education */}
            <div className="space-y-1">
              <h3 className="text-xs font-heading font-extrabold uppercase tracking-wider text-[#14123a] border-b border-gray-200 pb-0.5">
                Education
              </h3>
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <div>
                  <strong className="text-[#111827]">{profile.college}</strong> — {profile.branch}
                </div>
                <span className="font-mono text-[11px] text-[#4b5563]">{profile.period}</span>
              </div>
              <div className="text-xs text-[#374151]">
                {profile.level} • <strong>CGPA: {profile.cgpa} / 10.0</strong>
              </div>
            </div>

            {/* Technical Skills (Matched prioritized first) */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-heading font-extrabold uppercase tracking-wider text-[#14123a] border-b border-gray-200 pb-0.5">
                Technical Skills
              </h3>
              <div className="text-xs leading-relaxed text-[#1f2937] space-y-1">
                {draft.matchedSkills.length > 0 && (
                  <div>
                    <strong className="text-[#14123a]">Core / Role-Aligned:</strong>{' '}
                    {draft.matchedSkills.join(' • ')}
                  </div>
                )}
                {draft.otherSkills.length > 0 && (
                  <div>
                    <strong className="text-[#4b5563]">Additional Skills:</strong>{' '}
                    {draft.otherSkills.join(' • ')}
                  </div>
                )}
              </div>
            </div>

            {/* Projects */}
            <div className="space-y-2.5">
              <h3 className="text-xs font-heading font-extrabold uppercase tracking-wider text-[#14123a] border-b border-gray-200 pb-0.5">
                Projects
              </h3>
              {draft.projects
                .filter((p) => p.included)
                .map((proj) => (
                  <div key={proj.id} className="space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <strong className="text-xs sm:text-sm text-[#14123a]">{proj.title}</strong>
                      <span className="font-mono text-[10px] text-[#4b5563]">
                        {proj.techStack.join(', ')}
                      </span>
                    </div>
                    <ul className="list-disc list-inside space-y-0.5 text-xs text-[#1f2937]">
                      {proj.bullets.map((b, i) => (
                        <li key={i} className="leading-relaxed">
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>

            {/* Milestones / Experience */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-heading font-extrabold uppercase tracking-wider text-[#14123a] border-b border-gray-200 pb-0.5">
                Engineering Milestones & Coursework
              </h3>
              <ul className="list-disc list-inside space-y-1 text-xs text-[#1f2937]">
                {experience
                  .filter((e) => e.type !== 'Education')
                  .slice(0, 4)
                  .map((e) => (
                    <li key={e.id}>
                      <strong>{e.title}</strong> ({e.period}) — {e.summary}
                    </li>
                  ))}
              </ul>
            </div>

            {/* Certificates (if present) */}
            {certificates.length > 0 && (
              <div className="space-y-1">
                <h3 className="text-xs font-heading font-extrabold uppercase tracking-wider text-[#14123a] border-b border-gray-200 pb-0.5">
                  Certificates
                </h3>
                <ul className="list-disc list-inside space-y-0.5 text-xs text-[#1f2937]">
                  {certificates.map((c) => (
                    <li key={c.id}>
                      <strong>{c.title}</strong> — {c.issuer}
                      {c.date ? ` (${c.date})` : ''}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
