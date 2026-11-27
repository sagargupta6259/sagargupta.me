"use client";

import {
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SocialIcon } from "@/components/ui/TechIcon";
import { portfolioConfig } from "@/data/portfolio";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection() {
  const { contact, profile } = portfolioConfig;
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitFeedback, setSubmitFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const visibleSocials = profile.socialLinks.filter(
    (link) =>
      link.platform !== "email" &&
      (link.platform !== "instagram" || contact.instagramOptionalEnabled)
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: no-op if clipboard permission is blocked
    }
  };

  const validateClient = () => {
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject (at least 3 characters).";
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitFeedback(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok || !result.ok) {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors);
        }
        setSubmitFeedback({
          type: "error",
          text:
            result.error ||
            "Could not send your message. Please try emailing directly.",
        });
        return;
      }

      setForm(INITIAL_FORM);
      setSubmitFeedback({
        type: "success",
        text:
          result.message ||
          "Thank you! Your message has been sent successfully.",
      });
    } catch {
      setSubmitFeedback({
        type: "error",
        text: "Network error while sending your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={contact.eyebrow}
          heading={contact.heading}
          subtitle={contact.subtitle}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Direct channels */}
          <ScrollReveal className="space-y-5 lg:col-span-5">
            <div className="glass-panel rounded-3xl p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/35 bg-[#5EEAD4]/15 px-3.5 py-1 text-xs font-medium text-[#5EEAD4]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {contact.responseExpectation}
              </div>

              <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-bold text-[#E6FAFF]">
                Direct Contact Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E6FAFF]/75">
                Prefer email or social platforms? Reach out directly through any
                of the verified links below.
              </p>

              {/* Email box with copy button */}
              <div className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-[#22D3EE]/20 bg-[#071923] p-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-w-0 items-center gap-3 text-[#E6FAFF] hover:text-[#22D3EE]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/15 text-[#22D3EE]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#5EEAD4]/80">
                      Email
                    </p>
                    <p className="truncate text-sm font-semibold">
                      {profile.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#22D3EE]/25 bg-[#0D2935] px-3 py-2 text-xs font-medium text-[#E6FAFF] transition-colors hover:border-[#5EEAD4]/60 hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#5EEAD4]"
                        aria-hidden="true"
                      />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Social Links */}
              <div className="mt-4 space-y-3.5">
                {visibleSocials.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-[#22D3EE]/15 bg-[#071923]/65 p-4 transition-all hover:border-[#5EEAD4]/55 hover:bg-[#0D2935]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#22D3EE]/20 bg-[#0D2935] text-[#E6FAFF] transition-colors group-hover:border-[#22D3EE]/50 group-hover:text-[#22D3EE]">
                        <SocialIcon
                          platform={link.platform}
                          className="h-4 w-4"
                        />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[#E6FAFF]">
                          {link.label}
                        </p>
                        <p className="font-mono text-xs text-[#E6FAFF]/65">
                          {link.handle}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#5EEAD4]/75 transition-transform group-hover:translate-x-0.5 group-hover:text-[#22D3EE]">
                      Visit →
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Contact Form */}
          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-7 sm:p-9"
            >
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#E6FAFF]">
                Send a Message
              </h3>
              <p className="mt-1.5 text-sm text-[#E6FAFF]/75">
                Have an opportunity, project idea, or question? Fill out the
                form below.
              </p>

              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, website: e.target.value }))
                  }
                />
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6FAFF]/85"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-[#22D3EE]/20 bg-[#071923] px-4 py-3 text-sm text-[#E6FAFF] placeholder:text-[#E6FAFF]/35 transition-colors focus:border-[#22D3EE] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6FAFF]/85"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-[#22D3EE]/20 bg-[#071923] px-4 py-3 text-sm text-[#E6FAFF] placeholder:text-[#E6FAFF]/35 transition-colors focus:border-[#22D3EE] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6FAFF]/85"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Internship inquiry, project collaboration, etc."
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-[#22D3EE]/20 bg-[#071923] px-4 py-3 text-sm text-[#E6FAFF] placeholder:text-[#E6FAFF]/35 transition-colors focus:border-[#22D3EE] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E6FAFF]/85"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share a bit about your team, timeline, or what you'd like to build together..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-y rounded-xl border border-[#22D3EE]/20 bg-[#071923] px-4 py-3 text-sm text-[#E6FAFF] placeholder:text-[#E6FAFF]/35 transition-colors focus:border-[#22D3EE] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-300">
                    {errors.message}
                  </p>
                )}
              </div>

              {submitFeedback && (
                <div
                  role="status"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                    submitFeedback.type === "success"
                      ? "border-[#5EEAD4]/40 bg-[#5EEAD4]/15 text-[#E6FAFF]"
                      : "border-rose-400/35 bg-rose-400/15 text-rose-100"
                  }`}
                >
                  {submitFeedback.type === "success" && (
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{submitFeedback.text}</span>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#22D3EE] to-[#5EEAD4] px-6 py-3 text-sm font-semibold text-[#071923] shadow-[0_0_24px_rgba(34,211,238,0.3)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(94,234,212,0.48)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>

                <a
                  href={`mailto:${profile.email}?subject=${encodeURIComponent(
                    form.subject || "Hello!"
                  )}`}
                  className="text-xs font-medium text-[#5EEAD4]/85 underline-offset-4 hover:text-[#22D3EE] hover:underline"
                >
                  Or open in default mail app
                </a>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
