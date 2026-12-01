import React from 'react';
import { FileText, Download, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolio.data';

export const ResumeApp: React.FC = () => {
  const { resume, profile } = portfolioData;

  return (
    <div className="space-y-5 text-ink">
      {resume.isAvailable ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-mint-soft border border-mint/40 text-xs">
            <span className="inline-flex items-center gap-2 font-semibold text-ink">
              <CheckCircle2 className="w-4 h-4 text-mint" />
              Verified PDF Resume Ready ({resume.fileName})
            </span>
            <div className="flex items-center gap-2">
              <a
                href={resume.filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-ink/15 text-ink font-semibold hover:border-blue"
              >
                <ExternalLink className="w-3.5 h-3.5" /> View
              </a>
              <a
                href={resume.filePath}
                download={resume.fileName}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue text-white font-semibold hover:opacity-95"
              >
                <Download className="w-3.5 h-3.5" /> Download PDF
              </a>
            </div>
          </div>

          <div className="w-full h-96 rounded-2xl overflow-hidden border border-ink/15 bg-white">
            <iframe
              src={`${resume.filePath}#toolbar=0`}
              title={`${profile.name} Resume PDF`}
              className="w-full h-full"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-sun-soft border border-sun/50 space-y-2 text-xs">
            <div className="flex items-center gap-2 font-bold text-sm text-ink">
              <AlertCircle className="w-4 h-4 text-ink shrink-0" />
              Resume PDF Pending Upload
            </div>
            <p className="text-ink/80 leading-relaxed">
              To keep all information strictly authentic, no placeholder resume PDF is generated. Place your genuine PDF at{' '}
              <code className="font-mono bg-white/80 px-1.5 py-0.5 rounded">{resume.filePath}</code> and set{' '}
              <code className="font-mono bg-white/80 px-1.5 py-0.5 rounded">resume.isAvailable: true</code> in{' '}
              <code className="font-mono bg-white/80 px-1.5 py-0.5 rounded">src/data/portfolio.data.ts</code>.
            </p>
          </div>

          {/* Verified Profile Snapshot */}
          <div className="p-5 rounded-2xl bg-white border border-ink/10 shadow-sm space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-blue">
              <FileText className="w-4 h-4" />
              Verified Academic Summary
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-panel border border-ink/10">
                <div className="text-ink/55 font-mono text-[10px] uppercase">Name</div>
                <div className="font-bold text-ink mt-0.5">{profile.name}</div>
              </div>
              <div className="p-3 rounded-xl bg-panel border border-ink/10">
                <div className="text-ink/55 font-mono text-[10px] uppercase">Degree & Branch</div>
                <div className="font-bold text-ink mt-0.5">{profile.branch}</div>
              </div>
              <div className="p-3 rounded-xl bg-panel border border-ink/10">
                <div className="text-ink/55 font-mono text-[10px] uppercase">Institution</div>
                <div className="font-bold text-ink mt-0.5">{profile.college}</div>
              </div>
              <div className="p-3 rounded-xl bg-panel border border-ink/10">
                <div className="text-ink/55 font-mono text-[10px] uppercase">Graduation & CGPA</div>
                <div className="font-bold text-blue mt-0.5">
                  {profile.period} • CGPA {profile.cgpa}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
