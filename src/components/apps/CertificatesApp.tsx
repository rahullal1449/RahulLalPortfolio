import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { portfolioData } from '@/data/portfolio.data';

export const CertificatesApp: React.FC = () => {
  if (portfolioData.certificates.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-ink">
      {portfolioData.certificates.map((cert) => (
        <div
          key={cert.id}
          className="p-4 rounded-2xl bg-white border border-ink/10 shadow-sm space-y-2"
        >
          <div className="flex items-start justify-between gap-2">
            <div className="p-2 rounded-xl bg-violet-soft text-violet">
              <Award className="w-5 h-5" />
            </div>
            {cert.date && <span className="text-[11px] font-mono text-ink/60">{cert.date}</span>}
          </div>
          <h3 className="font-heading font-bold text-sm text-ink">{cert.title}</h3>
          <p className="text-xs text-ink/70">{cert.issuer}</p>
          {cert.verifyUrl && (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue hover:underline"
            >
              Verify Credential <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      ))}
    </div>
  );
};
