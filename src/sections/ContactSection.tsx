import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioConfig';
import { SectionHeading } from '../components/SectionHeading';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const { identity, social } = PORTFOLIO_CONFIG;

  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submissionState, setSubmissionState] = useState<'idle' | 'mailto_opened'>('idle');
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Please add a short subject.';
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submissionState !== 'idle') {
      setSubmissionState('idle');
    }
  };

  const buildFormattedBody = () => {
    return [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Subject: ${values.subject.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');
  };

  const buildMailtoUrl = () => {
    return `mailto:${encodeURIComponent(
      social.contactEmail
    )}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(
      buildFormattedBody()
    )}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmissionState('idle');
      return;
    }

    window.location.href = buildMailtoUrl();
    setSubmissionState('mailto_opened');
  };

  const handleCopyMessage = async () => {
    const formatted = buildFormattedBody();
    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Have an idea or opportunity? Let's build something meaningful."
          subtitle="Reach out to collaborate on projects, discuss software engineering, or connect around emerging technologies."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="rounded-3xl border border-white/10 bg-[#151823] p-6 sm:p-7 space-y-5">
              <div>
                <h3 className="font-display text-xl font-bold text-[#F5F5F7]">
                  Direct Channels
                </h3>
                <p className="mt-1.5 text-sm text-[#A1A1AA]">
                  Open to conversations about technology, internships, collaborative builds, and
                  learning opportunities.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-[#10121A] p-4">
                  <MapPin className="h-5 w-5 shrink-0 text-[#8B5CF6]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#A1A1AA]">Location</p>
                    <p className="text-sm font-semibold text-[#F5F5F7]">{identity.location}</p>
                  </div>
                </div>

                <a
                  href={`mailto:${social.contactEmail}`}
                  className="group flex items-center gap-3 rounded-2xl border border-white/8 bg-[#10121A] p-4 transition-all hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/10"
                >
                  <Mail
                    className="h-5 w-5 shrink-0 text-[#3B82F6] transition-transform group-hover:scale-105"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#A1A1AA]">Email</p>
                    <p className="break-all text-sm font-semibold text-[#F5F5F7] group-hover:text-[#93c5fd]">
                      {social.contactEmail}
                    </p>
                  </div>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={social.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-[#10121A] px-4 py-3 text-xs font-semibold text-[#F5F5F7] transition-all hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/15"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>

                <a
                  href={social.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/12 bg-[#10121A] px-4 py-3 text-xs font-semibold text-[#F5F5F7] transition-all hover:border-[#3B82F6] hover:bg-[#3B82F6]/15"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/10 bg-[#151823] p-6 sm:p-8 space-y-5"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D4D4D8]"
                  >
                    Name <span className="text-[#8B5CF6]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#10121A] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] transition-colors focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#D4D4D8]"
                  >
                    Email <span className="text-[#8B5CF6]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="mt-2 w-full rounded-xl border border-white/10 bg-[#10121A] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] transition-colors focus:border-[#8B5CF6] focus:outline-none"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4D4D8]"
                >
                  Subject <span className="text-[#8B5CF6]">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Project collaboration, internship inquiry, or hello"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-[#10121A] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] transition-colors focus:border-[#8B5CF6] focus:outline-none"
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#D4D4D8]"
                >
                  Message <span className="text-[#8B5CF6]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about your idea, role, or topic..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#10121A] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] transition-colors focus:border-[#8B5CF6] focus:outline-none"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Mailto Fallback Feedback State */}
              {submissionState === 'mailto_opened' && (
                <div
                  role="status"
                  className="space-y-3 rounded-2xl border border-[#3B82F6]/35 bg-[#3B82F6]/10 p-4 text-xs leading-relaxed text-[#dbeafe]"
                >
                  <p>
                    Your default email application is opening via{' '}
                    <code className="font-mono">mailto:</code> addressed to{' '}
                    <span className="font-semibold text-white">{social.contactEmail}</span> with
                    your subject and message pre-filled. Please review and send it from your mail
                    client.
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={buildMailtoUrl()}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#3B82F6]/45 bg-[#08090D]/70 px-3.5 py-2 text-xs font-semibold text-[#dbeafe] transition-colors hover:bg-[#08090D]"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      Open Email App Again
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#08090D]/70 px-3.5 py-2 text-xs font-semibold text-[#F5F5F7] transition-colors hover:bg-[#08090D]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-300" />
                          Copied Message
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Copy Message
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="text-xs text-[#A1A1AA]">
                  Opens your default email application via{' '}
                  <code className="font-mono text-[#D4D4D8]">mailto:</code> with your message
                  pre-filled.
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#8B5CF6]/20 transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Open Email Client
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
