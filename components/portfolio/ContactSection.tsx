'use client';

import React, { useState } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { ENGINEER_PROFILE } from '@/lib/portfolio-data';
import { ContactPayload, validateContactPayload } from '@/lib/contact-validation';

export function ContactSection() {
  const [form, setForm] = useState<ContactPayload>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');

  const handleFieldChange = (field: keyof ContactPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateContactPayload(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitState('error');
      setServerMessage('Please review the highlighted fields before sending.');
      return;
    }

    setSubmitState('submitting');
    setErrors({});
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(validation.sanitized),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        setSubmitState('error');
        setErrors(data.errors || {});
        setServerMessage(data.message || 'Unable to send your message right now.');
        return;
      }

      setSubmitState('success');
      setServerMessage(data.message);
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setSubmitState('error');
      setServerMessage('Network error while submitting inquiry. Please try again.');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-titanium/12 py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-xs tracking-wide text-reactor-cyan">
            06. Contact & Direct Channels
          </p>
          <h2
            id="contact-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-porcelain sm:text-4xl"
          >
            Start an engineering conversation
          </h2>
          <p className="mt-4 text-base text-titanium-muted">
            {ENGINEER_PROFILE.availability}. Reach out for engineering roles, architecture reviews, or interactive WebGL collaborations.
          </p>

          <dl className="mt-8 space-y-4 border-t border-titanium/12 pt-6 text-sm">
            <div className="flex items-center justify-between gap-4">
              <dt className="font-mono text-xs text-titanium-muted">Email</dt>
              <dd>
                <a
                  href={`mailto:${ENGINEER_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 font-medium text-porcelain hover:text-reactor-cyan"
                >
                  <Mail className="h-4 w-4 text-reactor-cyan" aria-hidden="true" />
                  <span>{ENGINEER_PROFILE.email}</span>
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="font-mono text-xs text-titanium-muted">GitHub</dt>
              <dd>
                <a
                  href={ENGINEER_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-porcelain underline-offset-4 hover:text-reactor-cyan hover:underline"
                >
                  github.com
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="font-mono text-xs text-titanium-muted">LinkedIn</dt>
              <dd>
                <a
                  href={ENGINEER_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-porcelain underline-offset-4 hover:text-reactor-cyan hover:underline"
                >
                  linkedin.com
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl border border-titanium/14 bg-graphite-elevated p-6 sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-titanium"
                >
                  Full name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Elena Vance"
                  className="mt-1.5 w-full rounded-md border border-titanium/20 bg-graphite px-3.5 py-2.5 text-sm text-porcelain placeholder:text-titanium-muted/50 focus:border-reactor-cyan"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-[#F28B82]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-titanium"
                >
                  Work email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="elena@company.com"
                  className="mt-1.5 w-full rounded-md border border-titanium/20 bg-graphite px-3.5 py-2.5 text-sm text-porcelain placeholder:text-titanium-muted/50 focus:border-reactor-cyan"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-[#F28B82]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-titanium"
              >
                Subject or role context
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={form.subject}
                onChange={(e) => handleFieldChange('subject', e.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                placeholder="Frontend Systems Engineer Role / Project Inquiry"
                className="mt-1.5 w-full rounded-md border border-titanium/20 bg-graphite px-3.5 py-2.5 text-sm text-porcelain placeholder:text-titanium-muted/50 focus:border-reactor-cyan"
              />
              {errors.subject && (
                <p id="contact-subject-error" className="mt-1.5 text-xs text-[#F28B82]">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-titanium"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                placeholder="Share details on the role, technical challenge, or timeline."
                className="mt-1.5 w-full rounded-md border border-titanium/20 bg-graphite px-3.5 py-2.5 text-sm text-porcelain placeholder:text-titanium-muted/50 focus:border-reactor-cyan"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-[#F28B82]">
                  {errors.message}
                </p>
              )}
            </div>

            {serverMessage && (
              <div
                role="status"
                aria-live="polite"
                className={`mt-5 flex items-start gap-2.5 rounded-md border px-4 py-3 text-sm ${
                  submitState === 'success'
                    ? 'border-reactor-cyan/40 bg-reactor-cyan/10 text-porcelain'
                    : 'border-armor-red/50 bg-armor-red/15 text-porcelain'
                }`}
              >
                {submitState === 'success' && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-reactor-cyan" aria-hidden="true" />
                )}
                <span>{serverMessage}</span>
              </div>
            )}

            <div className="mt-6 flex items-center justify-end">
              <button
                type="submit"
                disabled={submitState === 'submitting'}
                className="inline-flex items-center gap-2 rounded-md bg-armor-red px-5 py-2.5 text-sm font-semibold text-porcelain transition-colors hover:bg-armor-red/90 disabled:opacity-60 whitespace-nowrap"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {submitState === 'submitting' ? 'Sending Inquiry…' : 'Send Inquiry'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
