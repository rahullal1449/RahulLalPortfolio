import React, { useState } from 'react';
import {
  Copy,
  Check,
  ExternalLink,
  FolderGit2,
  Linkedin,
  Mail,
  Send,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
} from 'lucide-react';
import { portfolioData } from '@/data/portfolio.data';
import { ContactFormData } from '@/types';

export const ContactApp: React.FC = () => {
  const { socials, profile } = portfolioData;
  const hasAnySocial = Boolean(socials.email || socials.github || socials.linkedin);

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'fallback' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const validate = (): boolean => {
    const errs: Partial<Record<keyof ContactFormData, string>> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      errs.subject = 'Please enter a subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please write at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return;
    if (!validate()) return;

    setStatus('submitting');
    setErrorMsg('');

    const apiUrl = import.meta.env.VITE_CONTACT_API_URL?.trim();
    if (apiUrl) {
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          setStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
        } else {
          const data = await res.json().catch(() => ({}));
          setStatus('error');
          setErrorMsg(data.message || 'Server returned an error. Please try again.');
        }
      } catch {
        setStatus('error');
        setErrorMsg('Network failure while submitting. Please retry.');
      }
    } else {
      setTimeout(() => setStatus('fallback'), 350);
    }
  };

  const handleCopyEmail = () => {
    if (!socials.email) return;
    navigator.clipboard.writeText(socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const mailtoHref = socials.email
    ? `mailto:${socials.email}?subject=${encodeURIComponent(
        formData.subject || `Portfolio Inquiry - ${profile.name}`
      )}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      )}`
    : '';

  return (
    <div className="space-y-5 text-ink">
      {/* Direct verified social buttons — hidden automatically when empty */}
      {hasAnySocial && (
        <div className="flex flex-wrap items-center gap-2.5 p-4 rounded-2xl bg-coral-soft/60 border border-coral/20">
          {socials.email && (
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-ink/12 text-xs font-semibold text-ink hover:border-coral transition-colors shadow-sm"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-mint" /> : <Copy className="w-3.5 h-3.5 text-coral" />}
              <span>{copied ? 'Email Copied!' : `Copy ${socials.email}`}</span>
            </button>
          )}

          {socials.github && (
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-ink text-white text-xs font-semibold hover:opacity-90"
            >
              <FolderGit2 className="w-3.5 h-3.5" />
              GitHub
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
          )}

          {socials.linkedin && (
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue text-white text-xs font-semibold hover:opacity-90"
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
          )}
        </div>
      )}

      {/* Contact Form Card */}
      <div className="p-5 rounded-2xl bg-white border border-ink/10 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-ink/10 pb-3">
          <div className="flex items-center gap-2 font-heading font-bold text-base text-ink">
            <Mail className="w-4 h-4 text-coral" />
            Send a Message
          </div>
          <span className="text-[11px] font-mono text-ink/55">
            {profile.careerObjective.split('/')[0].trim()}
          </span>
        </div>

        {status === 'success' && (
          <div className="p-4 rounded-xl bg-mint-soft border border-mint/40 text-ink text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4 text-mint" />
              Message Dispatched!
            </div>
            <p className="text-ink/80">Thanks for reaching out. Rahul Lal has received your message.</p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="px-3 py-1.5 rounded-lg bg-ink text-white font-semibold"
            >
              Send Another Message
            </button>
          </div>
        )}

        {status === 'fallback' && (
          <div className="p-4 rounded-xl bg-sun-soft border border-sun/50 text-ink text-xs space-y-3">
            <div className="flex items-center gap-2 font-bold text-sm">
              <AlertCircle className="w-4 h-4 text-ink" />
              Backend Contact Endpoint Not Configured Yet
            </div>
            <p className="text-ink/80 leading-relaxed">
              This portfolio never pretends a message was sent without a verified server integration (`VITE_CONTACT_API_URL`).
              {socials.email
                ? ' You can launch your email client below with your message pre-filled.'
                : ' Direct email address is currently pending configuration in portfolio.data.ts.'}
            </p>
            <div className="flex flex-wrap gap-2">
              {mailtoHref && (
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue text-white font-semibold"
                >
                  Open Mail Client <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="px-3.5 py-2 rounded-xl bg-white border border-ink/15 text-ink font-semibold"
              >
                Edit Message
              </button>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="p-4 rounded-xl bg-coral-soft border border-coral/35 text-ink text-xs space-y-2">
            <div className="flex items-center gap-2 font-bold text-coral">
              <AlertCircle className="w-4 h-4" />
              Submission Error
            </div>
            <p className="text-ink/80">{errorMsg}</p>
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-ink text-white font-semibold"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Retry
            </button>
          </div>
        )}

        {status !== 'success' && status !== 'fallback' && (
          <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
            <input
              type="text"
              name="website_url"
              value={formData.honeypot}
              onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1">
                <label htmlFor="os-contact-name" className="text-xs font-semibold text-ink/80">
                  Name <span className="text-coral">*</span>
                </label>
                <input
                  id="os-contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  placeholder="Your name"
                  className={`w-full px-3.5 py-2 rounded-xl bg-panel border text-xs text-ink focus:outline-none ${
                    errors.name ? 'border-coral' : 'border-ink/15 focus:border-blue'
                  }`}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="text-[11px] text-coral font-medium">{errors.name}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="os-contact-email" className="text-xs font-semibold text-ink/80">
                  Email <span className="text-coral">*</span>
                </label>
                <input
                  id="os-contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  placeholder="you@company.com"
                  className={`w-full px-3.5 py-2 rounded-xl bg-panel border text-xs text-ink focus:outline-none ${
                    errors.email ? 'border-coral' : 'border-ink/15 focus:border-blue'
                  }`}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="text-[11px] text-coral font-medium">{errors.email}</p>}
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="os-contact-subject" className="text-xs font-semibold text-ink/80">
                Subject <span className="text-coral">*</span>
              </label>
              <input
                id="os-contact-subject"
                type="text"
                value={formData.subject}
                onChange={(e) => {
                  setFormData({ ...formData, subject: e.target.value });
                  if (errors.subject) setErrors({ ...errors, subject: undefined });
                }}
                placeholder="SDE Intern Opportunity / Collaboration"
                className={`w-full px-3.5 py-2 rounded-xl bg-panel border text-xs text-ink focus:outline-none ${
                  errors.subject ? 'border-coral' : 'border-ink/15 focus:border-blue'
                }`}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <p className="text-[11px] text-coral font-medium">{errors.subject}</p>}
            </div>

            <div className="space-y-1">
              <label htmlFor="os-contact-message" className="text-xs font-semibold text-ink/80">
                Message <span className="text-coral">*</span>
              </label>
              <textarea
                id="os-contact-message"
                rows={4}
                value={formData.message}
                onChange={(e) => {
                  setFormData({ ...formData, message: e.target.value });
                  if (errors.message) setErrors({ ...errors, message: undefined });
                }}
                placeholder="Write your message..."
                className={`w-full px-3.5 py-2 rounded-xl bg-panel border text-xs text-ink resize-none focus:outline-none ${
                  errors.message ? 'border-coral' : 'border-ink/15 focus:border-blue'
                }`}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <p className="text-[11px] text-coral font-medium">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-coral text-white text-xs font-bold shadow-soft hover:opacity-95 disabled:opacity-50 transition-all"
            >
              {status === 'submitting' ? (
                <RefreshCw className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {status === 'submitting' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
