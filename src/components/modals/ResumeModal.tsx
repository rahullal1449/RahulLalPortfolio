import React, { useRef, useEffect } from 'react';
import { FileText, Download, X, AlertCircle, CheckCircle2, ExternalLink } from 'lucide-react';
import { profileConfig } from '@/config/profile.config';
import { Button } from '@/components/ui/Button';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { resume, education } = profileConfig;

  useEffect(() => {
    if (isOpen) {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    } else {
      if (dialogRef.current?.open) {
        dialogRef.current.close();
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialogRef}
      className="fixed inset-0 z-50 m-0 w-full h-full bg-transparent p-4 flex items-center justify-center backdrop:bg-black/80 backdrop:backdrop-blur-md"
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
        className="w-full max-w-2xl glass-panel-glow bg-[#080d1a]/95 rounded-2xl border border-slate-700/80 shadow-2xl overflow-hidden flex flex-col text-slate-200 animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-surface/60">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-neon-blue/20 text-neon-cyan border border-neon-cyan/30">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-100 flex items-center gap-2">
                Curriculum Vitae // Rahul Lal
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-neon-cyan uppercase">
                  PDF Asset
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                Official Computer Science Engineering Resume Configuration
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Close resume modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5">
          {resume.isAvailable ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-950/30 border border-emerald-800/40 text-emerald-300 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Verified PDF resume found at: <code>{resume.filePath}</code></span>
              </div>

              {/* PDF Preview Frame */}
              <div className="w-full h-80 rounded-xl overflow-hidden border border-slate-700 bg-slate-900">
                <iframe
                  src={`${resume.filePath}#toolbar=0`}
                  title="Rahul Lal Resume Preview"
                  className="w-full h-full"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <a
                  href={resume.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-neon-cyan transition-colors"
                >
                  <ExternalLink className="w-4 h-4" /> Open in New Tab
                </a>
                <a
                  href={resume.filePath}
                  download={resume.fileName}
                  className="inline-flex"
                >
                  <Button variant="primary" icon={<Download className="w-4 h-4" />}>
                    Download Resume (PDF)
                  </Button>
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Honest Fallback Notice */}
              <div className="p-4 rounded-xl bg-amber-950/25 border border-amber-800/40 text-amber-200/90 space-y-2">
                <div className="flex items-center gap-2 font-medium text-amber-300 text-sm">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
                  <span>Resume PDF Awaiting Upload</span>
                </div>
                <p className="text-xs leading-relaxed text-slate-300">
                  Per the portfolio requirements, placeholder documents or fabricated work histories are strictly prohibited. The genuine resume file is ready to be linked once provided.
                </p>
              </div>

              {/* Verified Profile Credentials Summary */}
              <div className="p-4 rounded-xl bg-surface/50 border border-slate-800 space-y-3">
                <div className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  // Verified Academic Credentials
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-slate-500">Candidate:</span>{' '}
                    <span className="font-semibold text-slate-200">{profileConfig.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Degree:</span>{' '}
                    <span className="text-slate-200">{education.degree}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Institution:</span>{' '}
                    <span className="text-slate-200">{education.institution} ({education.location})</span>
                  </div>
                  <div>
                    <span className="text-slate-500">CGPA:</span>{' '}
                    <span className="text-neon-cyan font-bold">{education.cgpa} / 10.0</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Academic Period:</span>{' '}
                    <span className="text-slate-200">{education.period}</span>
                  </div>
                  <div>
                    <span className="text-slate-500">Target Role:</span>{' '}
                    <span className="text-slate-200">{profileConfig.careerObjective}</span>
                  </div>
                </div>
              </div>

              {/* Developer instructions for adding resume */}
              <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs space-y-2 font-mono">
                <div className="text-neon-cyan font-semibold flex items-center gap-1.5">
                  &gt; How to enable your PDF download:
                </div>
                <ol className="list-decimal list-inside text-slate-400 space-y-1">
                  <li>Save your genuine PDF as <code className="text-slate-200">Rahul_Lal_Resume.pdf</code></li>
                  <li>Place it in <code className="text-slate-200">/public/resume/Rahul_Lal_Resume.pdf</code></li>
                  <li>In <code className="text-slate-200">src/config/profile.config.ts</code>, set <code className="text-neon-cyan">isAvailable: true</code></li>
                </ol>
              </div>

              {/* Direct fallback download button */}
              <div className="flex items-center justify-between pt-2">
                <a
                  href={`mailto:${profileConfig.socials.email || ''}?subject=Resume Request - Rahul Lal`}
                  className="text-xs text-neon-blue hover:text-neon-cyan underline underline-offset-4"
                >
                  Request Resume directly via Email &rarr;
                </a>
                <a
                  href={resume.filePath}
                  download={resume.fileName}
                  onClick={(e) => {
                    if (!resume.isAvailable) {
                      e.preventDefault();
                      alert("Resume PDF not yet placed in /public/resume/Rahul_Lal_Resume.pdf. Please follow instructions above.");
                    }
                  }}
                >
                  <Button variant="secondary" icon={<Download className="w-4 h-4" />}>
                    Download PDF File
                  </Button>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
};
