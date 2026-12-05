import React, { useState, useEffect } from 'react';
import { Mail, Linkedin, Github, FileDown, ArrowUpRight, CheckCircle2, Send, Copy, Check, AlertCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!submitted) return;

    setCountdown(5);
    const intervalId = window.setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          setSubmitted(false);
          setSubmitError(null);
          return 5;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [submitted]);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) errs.subject = 'Please enter a subject';
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      errs.message = 'Message must be at least 8 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      // text/plain avoids CORS preflight OPTIONS requests that Google Apps Script does not handle
      const response = await fetch(PERSONAL_INFO.contactSheetEndpoint, {
        method: 'POST',
        redirect: 'follow',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const result = await response.json();
      if (result.status !== 'success') {
        throw new Error(result.message || 'Unable to save message to Google Sheet.');
      }

      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      setSubmitted(true);
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#bef264', '#a3e635', '#ffffff']
      });
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : 'Network error occurred.';
      setSubmitError(`Could not send message right now (${errMsg}). Please try again or email ${PERSONAL_INFO.links.email} directly.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.links.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-24 border-t border-dark-border relative bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="space-y-3 mb-16 max-w-3xl">
          <span className="text-xs font-mono tracking-widest text-lime-neon uppercase block font-bold">
            // 07 &bull; GET IN TOUCH
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-tight">
            Have an Idea? <span className="font-editorial-italic text-lime-neon block sm:inline">Let's Build Something Meaningful.</span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg pt-2 leading-relaxed">
            I am always open to exploring technical discussions, project collaborations, data science internships, and emerging AI opportunities.
          </p>
        </div>

        {/* Two-Column Grid: Left Direct Channels | Right Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Contacts & Download CV (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-8 rounded-2xl dark-card space-y-6">
              <h3 className="font-display font-bold text-xl text-white">
                Direct Channels
              </h3>

              <div className="space-y-4">
                
                {/* Verified Email Card with Copy button */}
                <div className="p-4 rounded-xl bg-dark-surface border border-dark-divider flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-dark-card border border-dark-border text-lime-neon">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">Direct Email</span>
                      <a
                        href={`mailto:${PERSONAL_INFO.links.email}`}
                        className="text-xs sm:text-sm font-mono text-white hover:text-lime-neon transition-colors"
                      >
                        {PERSONAL_INFO.links.email}
                      </a>
                    </div>
                  </div>

                  <button
                    onClick={copyEmail}
                    className="p-2 rounded-lg bg-dark-card border border-dark-border text-slate-300 hover:text-lime-neon transition-colors"
                    title="Copy email address"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-lime-neon" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* LinkedIn Card */}
                <a
                  href={PERSONAL_INFO.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-dark-surface border border-dark-divider hover:border-lime-neon flex items-center justify-between text-xs font-mono text-slate-300 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-dark-card border border-dark-border text-lime-neon">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">LinkedIn</span>
                      <span className="text-xs sm:text-sm font-medium text-white">Ashwin Sivaram</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-lime-neon transition-colors" />
                </a>

                {/* GitHub Card */}
                <a
                  href={PERSONAL_INFO.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-dark-surface border border-dark-divider hover:border-lime-neon flex items-center justify-between text-xs font-mono text-slate-300 hover:text-white transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-dark-card border border-dark-border text-lime-neon">
                      <Github className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase text-slate-400 block font-bold">GitHub</span>
                      <span className="text-xs sm:text-sm font-medium text-white">@ashwinsiva007</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-lime-neon transition-colors" />
                </a>

              </div>

              {/* Resume Download CTA */}
              <div className="pt-2">
                <a
                  href="/assets/resume.pdf"
                  download="Ashwin_Sivaram_Resume.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-dark-surface hover:bg-dark-border text-white border border-dark-divider hover:border-lime-neon text-xs font-mono transition-all font-bold"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileDown className="w-4 h-4 text-lime-neon" />
                  <span>Download Curriculum Vitae (PDF)</span>
                </a>
              </div>

            </div>

          </div>

          {/* Right Column: Contact Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-9 rounded-2xl dark-card">
              
              <h3 className="font-display font-bold text-xl text-white mb-2">
                Send a Message
              </h3>
              <p className="text-xs text-slate-400 mb-6 font-mono">
                Fill the fields below to initiate an inquiry or conversation.
              </p>

              {submitted ? (
                <div className="p-8 rounded-xl bg-dark-surface border border-lime-neon/40 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-lime-neon mx-auto" />
                  <h4 className="font-display font-bold text-lg text-white">Message Sent Successfully!</h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto">
                    Thank you for reaching out! Your details and message have been saved directly.
                  </p>
                  <p className="text-[11px] font-mono text-lime-neon">
                    Refreshing contact form in {countdown}s...
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setSubmitError(null);
                    }}
                    className="mt-2 px-5 py-2 rounded-full bg-lime-neon text-dark-bg text-xs font-bold font-mono hover:bg-lime-bright transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400 block font-bold">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-surface border text-xs text-white outline-none transition-colors ${
                          errors.name ? 'border-red-500' : 'border-dark-border focus:border-lime-neon'
                        }`}
                      />
                      {errors.name && <p className="text-[10px] text-red-400 font-mono">{errors.name}</p>}
                    </div>

                    {/* Email */}
                    <div className="space-y-1">
                      <label className="text-xs font-mono text-slate-400 block font-bold">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-dark-surface border text-xs text-white outline-none transition-colors ${
                          errors.email ? 'border-red-500' : 'border-dark-border focus:border-lime-neon'
                        }`}
                      />
                      {errors.email && <p className="text-[10px] text-red-400 font-mono">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 block font-bold">
                      Subject *
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Project Discussion / Data Science Internship"
                      className={`w-full px-4 py-3 rounded-xl bg-dark-surface border text-xs text-white outline-none transition-colors ${
                        errors.subject ? 'border-red-500' : 'border-dark-border focus:border-lime-neon'
                      }`}
                    />
                    {errors.subject && <p className="text-[10px] text-red-400 font-mono">{errors.subject}</p>}
                  </div>

                  {/* Message */}
                  <div className="space-y-1">
                    <label className="text-xs font-mono text-slate-400 block font-bold">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here..."
                      className={`w-full px-4 py-3 rounded-xl bg-dark-surface border text-xs text-white outline-none transition-colors resize-none ${
                        errors.message ? 'border-red-500' : 'border-dark-border focus:border-lime-neon'
                      }`}
                    />
                    {errors.message && <p className="text-[10px] text-red-400 font-mono">{errors.message}</p>}
                  </div>

                  {submitError && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/40 flex items-start gap-2.5 text-xs text-red-300">
                      <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Submit Button in Electric Lime */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-lime-neon hover:bg-lime-bright text-dark-bg text-xs font-extrabold tracking-wide transition-all shadow-lg shadow-lime-neon/20 hover:shadow-lime-neon/40 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                        Send Message
                      </span>
                    )}
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
