"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { isValidEmail } from "@/lib/utils";
import { Reveal, SectionHeader } from "./MotionPrimitives";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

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

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const formLoadedAtRef = useRef<number>(0);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error" | "fallback";
    message: string;
  } | null>(null);

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  const mailtoHref = `mailto:${PORTFOLIO_CONFIG.personal.email}?subject=${encodeURIComponent(
    form.subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(
    `Hi ${PORTFOLIO_CONFIG.brand.shortName},\n\n${form.message}\n\nBest regards,\n${form.name}${
      form.email ? ` (${form.email})` : ""
    }`
  )}`;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback(null);

    if (form.name.trim().length < 2) {
      setFeedback({ type: "error", message: "Please enter your name (at least 2 characters)." });
      return;
    }
    if (!isValidEmail(form.email)) {
      setFeedback({ type: "error", message: "Please enter a valid email address." });
      return;
    }
    if (form.subject.trim().length < 3) {
      setFeedback({ type: "error", message: "Please enter a subject (at least 3 characters)." });
      return;
    }
    if (form.message.trim().length < 10) {
      setFeedback({ type: "error", message: "Please enter a message (at least 10 characters)." });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, formLoadedAt: formLoadedAtRef.current }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        code?: string;
        message?: string;
      };

      if (response.ok && data.ok) {
        setFeedback({
          type: "success",
          message: data.message || "Your message has been sent successfully.",
        });
        setForm(INITIAL_FORM);
        return;
      }

      if (data.code === "EMAIL_NOT_CONFIGURED") {
        setFeedback({
          type: "fallback",
          message:
            data.message ||
            "Email service is not configured yet. Please use the direct email button below.",
        });
        return;
      }

      setFeedback({
        type: "error",
        message: data.message || "Something went wrong. Please try again.",
      });
    } catch {
      setFeedback({
        type: "fallback",
        message:
          "Network error while reaching the contact service. You can send directly via your email client below.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="border-t border-border-subtle bg-bg-primary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 / Contact"
          title={PORTFOLIO_CONFIG.contact.heading}
          subtitle={PORTFOLIO_CONFIG.contact.description}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Contact Details Column */}
          <Reveal className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-xs sm:p-7">
              <h3 className="font-serif text-lg font-semibold text-navy-deep">
                Direct Contact
              </h3>
              <div className="mt-5 space-y-3.5">
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.personal.email}`}
                  className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-bg-primary p-3.5 transition-colors hover:border-gold-primary"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-hover" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-text-secondary">Email</p>
                    <p className="truncate text-sm font-medium text-navy-deep">
                      {PORTFOLIO_CONFIG.personal.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${PORTFOLIO_CONFIG.personal.phone.replace(/\s+/g, "")}`}
                  className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-bg-primary p-3.5 transition-colors hover:border-gold-primary"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-hover" />
                  <div>
                    <p className="text-xs font-medium text-text-secondary">Phone</p>
                    <p className="text-sm font-medium text-navy-deep">
                      {PORTFOLIO_CONFIG.personal.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-bg-primary p-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-hover" />
                  <div>
                    <p className="text-xs font-medium text-text-secondary">Location</p>
                    <p className="text-sm font-medium text-navy-deep">
                      {PORTFOLIO_CONFIG.personal.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-border-subtle pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-text-secondary">
                  Social Profiles
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={PORTFOLIO_CONFIG.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-gold-border bg-bg-primary px-4 py-2 text-xs font-semibold text-navy-deep transition-colors hover:border-gold-primary hover:bg-navy-deep hover:text-white"
                  >
                    <LinkedInIcon className="h-4 w-4 text-gold-hover" />
                    LinkedIn
                  </a>
                  <a
                    href={PORTFOLIO_CONFIG.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-gold-border bg-bg-primary px-4 py-2 text-xs font-semibold text-navy-deep transition-colors hover:border-gold-primary hover:bg-navy-deep hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4 text-gold-hover" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form Column */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-gold-border bg-bg-card p-6 shadow-xs sm:p-8"
            >
              {/* Honeypot field hidden from real users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold text-navy-deep"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-navy-deep placeholder:text-text-muted focus:border-gold-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-light/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold text-navy-deep"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-navy-deep placeholder:text-text-muted focus:border-gold-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-light/60"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold text-navy-deep"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Internship opportunity / Project collaboration"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-xl border border-border-subtle bg-bg-primary px-4 py-2.5 text-sm text-navy-deep placeholder:text-text-muted focus:border-gold-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-light/60"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold text-navy-deep"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me about your project, role, or idea..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-y rounded-xl border border-border-subtle bg-bg-primary px-4 py-3 text-sm text-navy-deep placeholder:text-text-muted focus:border-gold-primary focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-light/60"
                />
              </div>

              {feedback ? (
                <div
                  role="status"
                  className={`mt-5 rounded-xl border p-4 text-sm ${
                    feedback.type === "success"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                      : feedback.type === "fallback"
                        ? "border-gold-border bg-gold-light/20 text-navy-deep"
                        : "border-rose-200 bg-rose-50 text-rose-900"
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {feedback.type === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-hover" />
                    )}
                    <div className="space-y-2">
                      <p>{feedback.message}</p>
                      {feedback.type === "fallback" ? (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-navy-deep px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-navy-secondary"
                        >
                          <Mail className="h-3.5 w-3.5 text-gold-light" />
                          Open in Email App ({PORTFOLIO_CONFIG.personal.email})
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gold-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-gold-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-hover disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary transition-colors hover:text-gold-hover"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Or email directly
                </a>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
