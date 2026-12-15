import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Mail, Send, AlertCircle } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (feedback) {
      setFeedback(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: 'error',
        text: 'Please fix the highlighted fields before composing your email.',
      });
      return;
    }

    const mailtoSubject = encodeURIComponent(formData.subject.trim());
    const mailtoBody = encodeURIComponent(
      `Hi Ayush,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()}`
    );
    const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    window.location.href = mailtoHref;
    setFeedback({
      type: 'success',
      text: `Your default email client was opened to send this message to ${PERSONAL_INFO.email}. If nothing opened, use the direct email link on the left.`,
    });
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have an Idea? Let's Build Something Great."
          subtitle="Open to academic feedback, collaboration on student web projects, and future frontend internship opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct contact details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45 }}
            className="flex min-w-0 flex-col gap-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-2xl p-6 sm:p-7">
              <h3 className="text-lg font-semibold text-white">Direct Channels</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Reach out directly via email or explore my repositories on GitHub.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email card */}
                <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-[11px] text-slate-400 uppercase">Email</p>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="block truncate text-sm font-medium text-white underline-offset-4 hover:text-purple-300 hover:underline"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-purple-600/90 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-purple-500"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Send Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-purple-400/40 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* GitHub card */}
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel-hover flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.025] p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500/15 text-sky-300">
                      <ExternalLink className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] text-slate-400 uppercase">GitHub</p>
                      <p className="text-sm font-medium text-white">{PERSONAL_INFO.githubHandle}</p>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-sky-300">Visit &rarr;</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Honest Mailto Message Composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="min-w-0 lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white">Compose an Email Draft</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  This static portfolio has no backend mail server—submitting validates your note and opens your email client pre-addressed to Ayush.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange('name')}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="e.g., Faculty Reviewer or Recruiter"
                    className="w-full rounded-xl border border-white/12 bg-[#060912] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-400 focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-slate-300">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange('subject')}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    placeholder="e.g., Feedback or Internship"
                    className="w-full rounded-xl border border-white/12 bg-[#060912] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-purple-400 focus:outline-none"
                  />
                  {errors.subject && (
                    <p id="contact-subject-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange('message')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-white/12 bg-[#060912] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-purple-400 focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    feedback.type === 'success'
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                      : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(147,51,234,0.65)] transition hover:from-purple-500 hover:to-blue-500"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Open in Email Client</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
