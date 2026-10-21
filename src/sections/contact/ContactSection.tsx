import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  CheckCircle2, 
  AlertCircle, 
  Copy, 
  ExternalLink, 
  FolderGit2, 
  Linkedin, 
  RefreshCw,
  ShieldCheck
} from 'lucide-react';
import { profileConfig } from '@/config/profile.config';
import { ContactFormData } from '@/types';
import { Button } from '@/components/ui/Button';

export const ContactSection: React.FC = () => {
  const { socials } = profileConfig;

  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
    honeypot: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'fallback-required' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  // Validate form inputs
  const validateForm = (): boolean => {
    const errs: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Please provide your full name (minimum 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please provide a valid email address.';
    }

    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      errs.subject = 'Please enter a clear subject (minimum 3 characters).';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Please write a message with at least 10 characters.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Check honeypot spam trap
    if (formData.honeypot) {
      return; // Silent drop for automated bots
    }

    if (!validateForm()) {
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    // Check if an external backend API endpoint is provided via environment variables
    const contactApiUrl = import.meta.env.VITE_CONTACT_API_URL;

    if (contactApiUrl) {
      try {
        const res = await fetch(contactApiUrl, {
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
          setErrorMessage(data.message || 'Server returned an error. Please try direct email.');
        }
      } catch (err) {
        setStatus('error');
        setErrorMessage('Network connection failure. Please use direct email fallback below.');
      }
    } else {
      // Per instructions: "If no backend or email provider is configured, explain that the contact form requires setup and offer a working email-link fallback. Do not pretend a message was sent."
      setTimeout(() => {
        setStatus('fallback-required');
      }, 500);
    }
  };

  const handleCopyEmail = () => {
    if (socials.email) {
      navigator.clipboard.writeText(socials.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } else {
      alert('Email is configured as a placeholder in src/config/profile.config.ts.');
    }
  };

  const mailtoHref = `mailto:${socials.email || ''}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry - Rahul Lal'
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  return (
    <section 
      id="contact" 
      className="relative py-24 bg-[#05070c] border-t border-slate-800/80"
      aria-label="Contact Information"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-2 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-mono uppercase tracking-wider">
            <Mail className="w-3.5 h-3.5" />
            <span>Direct Communication // 連絡先</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Initiate Contact
          </h2>
          <p className="text-sm text-slate-400 max-w-xl">
            Currently interviewing and exploring Software Development Engineer and SDE Intern opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels & Verified Handles */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-5">
              <div className="text-xs font-mono uppercase tracking-wider text-neon-cyan">
                // Direct Verified Channels
              </div>

              {/* Email Card */}
              <div className="p-4 rounded-xl bg-surface/60 border border-slate-800 space-y-2">
                <div className="text-[10px] font-mono text-slate-500 uppercase flex items-center justify-between">
                  <span>Electronic Mail</span>
                  {socials.email && (
                    <span className="text-emerald-400 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> VERIFIED
                    </span>
                  )}
                </div>
                <div className="text-sm font-mono text-slate-200 break-all">
                  {socials.email || 'Configured in src/config/profile.config.ts'}
                </div>
                {socials.email && (
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 text-xs text-neon-blue hover:text-neon-cyan transition-colors"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedEmail ? 'Copied to Clipboard!' : 'Copy Email Address'}</span>
                  </button>
                )}
              </div>

              {/* Social Channels */}
              <div className="space-y-2.5">
                <div className="text-[10px] font-mono text-slate-500 uppercase">
                  Professional Profiles
                </div>

                <div className="flex flex-col gap-2">
                  {socials.github ? (
                    <a
                      href={socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-surface/40 border border-slate-800/80 hover:border-slate-700 flex items-center justify-between text-xs text-slate-300 hover:text-white transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <FolderGit2 className="w-4 h-4 text-slate-400" />
                        <span>GitHub Profile</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                    </a>
                  ) : (
                    <div className="p-3 rounded-xl bg-surface/20 border border-slate-800/40 flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-2.5">
                        <FolderGit2 className="w-4 h-4" />
                        <span>GitHub Profile [Placeholder]</span>
                      </div>
                      <span className="text-[10px] font-mono">Configurable</span>
                    </div>
                  )}

                  {socials.linkedin ? (
                    <a
                      href={socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-xl bg-surface/40 border border-slate-800/80 hover:border-slate-700 flex items-center justify-between text-xs text-slate-300 hover:text-white transition-colors"
                    >
                      <div className="flex items-center gap-2.5">
                        <Linkedin className="w-4 h-4 text-blue-400" />
                        <span>LinkedIn Profile</span>
                      </div>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                    </a>
                  ) : (
                    <div className="p-3 rounded-xl bg-surface/20 border border-slate-800/40 flex items-center justify-between text-xs text-slate-500">
                      <div className="flex items-center gap-2.5">
                        <Linkedin className="w-4 h-4" />
                        <span>LinkedIn Profile [Placeholder]</span>
                      </div>
                      <span className="text-[10px] font-mono">Configurable</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel-glow rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-neon-violet">
                  // Dispatch Message
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  SECURE_CLIENT_VALIDATION
                </span>
              </div>

              {/* Success Notification */}
              {status === 'success' && (
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/50 text-emerald-300 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Message Successfully Dispatched!</span>
                  </div>
                  <p className="text-slate-300">
                    Thank you for reaching out. Your message has been received by Rahul Lal.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setStatus('idle')}
                    className="mt-2"
                  >
                    Send Another Message
                  </Button>
                </div>
              )}

              {/* Honest Fallback Notice (No server backend configured) */}
              {status === 'fallback-required' && (
                <div className="p-4 rounded-xl bg-amber-950/30 border border-amber-800/40 text-amber-300 text-xs space-y-3">
                  <div className="flex items-center gap-2 font-semibold text-sm">
                    <AlertCircle className="w-4 h-4 shrink-0 text-amber-400" />
                    <span>Direct Mail Client Dispatch</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed">
                    A backend server endpoint (e.g., Resend / SendGrid) is not yet configured for this static site. Click below to launch your default email client with your message pre-filled, or copy the direct email address.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <a href={mailtoHref} className="inline-flex">
                      <Button size="sm" variant="primary" icon={<ExternalLink className="w-3.5 h-3.5" />}>
                        Open Default Mail Client
                      </Button>
                    </a>
                    {socials.email && (
                      <Button size="sm" variant="secondary" icon={<Copy className="w-3.5 h-3.5" />} onClick={handleCopyEmail}>
                        {copiedEmail ? 'Copied!' : 'Copy Email Address'}
                      </Button>
                    )}
                    <Button size="sm" variant="ghost" onClick={() => setStatus('idle')}>
                      Edit Message
                    </Button>
                  </div>
                </div>
              )}

              {/* Error Notification */}
              {status === 'error' && (
                <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/50 text-rose-300 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Submission Failed</span>
                  </div>
                  <p className="text-slate-300">{errorMessage}</p>
                  <div className="flex items-center gap-2 pt-1">
                    <Button size="sm" variant="secondary" icon={<RefreshCw className="w-3.5 h-3.5" />} onClick={() => setStatus('idle')}>
                      Retry Form
                    </Button>
                    <a href={mailtoHref}>
                      <Button size="sm" variant="outline">
                        Send via Mail Client
                      </Button>
                    </a>
                  </div>
                </div>
              )}

              {/* Actual Form Fields */}
              {status !== 'success' && status !== 'fallback-required' && (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {/* Honeypot hidden input for bots */}
                  <input
                    type="text"
                    name="phone_number_verification"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label htmlFor="contact-name" className="text-xs font-mono text-slate-300">
                        Your Name <span className="text-neon-cyan">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="e.g. Alex Mercer"
                        className={`w-full px-3.5 py-2.5 bg-surface/70 border rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none transition-colors ${
                          errors.name ? 'border-rose-500 focus:border-rose-400' : 'border-slate-700 focus:border-neon-cyan'
                        }`}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                      />
                      {errors.name && (
                        <p id="name-error" className="text-[11px] text-rose-400 font-mono">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label htmlFor="contact-email" className="text-xs font-mono text-slate-300">
                        Email Address <span className="text-neon-cyan">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="e.g. alex@company.com"
                        className={`w-full px-3.5 py-2.5 bg-surface/70 border rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none transition-colors ${
                          errors.email ? 'border-rose-500 focus:border-rose-400' : 'border-slate-700 focus:border-neon-cyan'
                        }`}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                      />
                      {errors.email && (
                        <p id="email-error" className="text-[11px] text-rose-400 font-mono">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label htmlFor="contact-subject" className="text-xs font-mono text-slate-300">
                      Subject <span className="text-neon-cyan">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: undefined });
                      }}
                      placeholder="e.g. SDE Opportunity / Technical Collaboration"
                      className={`w-full px-3.5 py-2.5 bg-surface/70 border rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none transition-colors ${
                        errors.subject ? 'border-rose-500 focus:border-rose-400' : 'border-slate-700 focus:border-neon-cyan'
                      }`}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'subject-error' : undefined}
                    />
                    {errors.subject && (
                      <p id="subject-error" className="text-[11px] text-rose-400 font-mono">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label htmlFor="contact-message" className="text-xs font-mono text-slate-300">
                      Message <span className="text-neon-cyan">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Discuss an open role, technical project, or software question..."
                      className={`w-full px-3.5 py-2.5 bg-surface/70 border rounded-xl text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none transition-colors resize-none ${
                        errors.message ? 'border-rose-500 focus:border-rose-400' : 'border-slate-700 focus:border-neon-cyan'
                      }`}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                    />
                    {errors.message && (
                      <p id="message-error" className="text-[11px] text-rose-400 font-mono">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      disabled={status === 'submitting'}
                      icon={status === 'submitting' ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      className="w-full sm:w-auto"
                    >
                      {status === 'submitting' ? 'Verifying & Sending...' : 'Submit Message'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
