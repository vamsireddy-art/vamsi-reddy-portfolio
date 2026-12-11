"use client";

import { type MouseEvent, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, Download, FileWarning, X } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { HeroPortrait } from "./HeroPortrait";
import { useSafeReducedMotion } from "./MotionPrimitives";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Hero({ hasResume }: { hasResume: boolean }) {
  const prefersReduced = useSafeReducedMotion();
  const [showResumeInfo, setShowResumeInfo] = useState(false);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 90, damping: 24, mass: 0.5 });
  const smoothY = useSpring(rawMouseY, { stiffness: 90, damping: 24, mass: 0.5 });

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [12, -12]);

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    rawMouseX.set(0);
    rawMouseY.set(0);
  }

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden bg-bg-primary py-14 sm:py-20"
    >
      {/* Architectural Grid & Subtle Gold/Navy Ambient Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(230,213,163,0.32)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(20,36,59,0.06)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-12 md:gap-8 lg:gap-12 lg:px-8">
        {/* Left Identity & CTA Column */}
        <div className="text-center md:col-span-7 md:text-left">
          <motion.div
            initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Factual Academic & Availability Pill */}
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-border bg-bg-card px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.14em] text-navy-secondary shadow-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-primary" />
              CSE UNDERGRADUATE • ADITYA UNIVERSITY
            </span>

            <h1 className="mt-6 font-serif text-4xl font-bold tracking-tight text-navy-deep sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
              <span className="block">{PORTFOLIO_CONFIG.personal.firstName}</span>
              <span className="mt-1 block text-navy-secondary">
                {PORTFOLIO_CONFIG.personal.lastName}
              </span>
            </h1>

            {/* Gold Accent Divider */}
            <div className="mx-auto mt-4 h-0.5 w-20 rounded-full bg-gold-primary md:mx-0" />

            <p className="mt-4 font-sans text-sm font-semibold tracking-wide text-gold-hover sm:text-base">
              {PORTFOLIO_CONFIG.brand.heroRoleTagline}
            </p>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary md:mx-0 sm:text-[17px]">
              {PORTFOLIO_CONFIG.personal.introduction}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 md:justify-start">
              <a
                href="#projects"
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gold-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-gold-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-hover hover:shadow-lg hover:shadow-gold-primary/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>

              {hasResume ? (
                <a
                  href={PORTFOLIO_CONFIG.personal.resume.publicPath}
                  download={PORTFOLIO_CONFIG.personal.resume.downloadFilename}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-gold-border bg-bg-card px-6 py-3 text-sm font-semibold text-navy-deep shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-primary hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2"
                >
                  <Download className="h-4 w-4 text-gold-hover" />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowResumeInfo(true)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-gold-border bg-bg-card px-6 py-3 text-sm font-semibold text-navy-deep shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-primary hover:bg-bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2"
                >
                  <Download className="h-4 w-4 text-gold-hover" />
                  Download Resume
                </button>
              )}
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center justify-center gap-3.5 md:justify-start">
              <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
                Connect
              </span>
              <div className="h-px w-8 bg-gold-border" />
              <a
                href={PORTFOLIO_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-card text-navy-deep shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-primary hover:text-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-subtle bg-bg-card text-navy-deep shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-primary hover:text-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Portrait Column */}
        <div className="md:col-span-5">
          <HeroPortrait
            parallaxX={portraitX}
            parallaxY={portraitY}
            glowX={glowX}
            glowY={glowY}
          />
        </div>
      </div>

      {/* Modal when public/resume.pdf is not yet added */}
      {showResumeInfo ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-gold-border bg-bg-card p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-border bg-gold-light/25 text-gold-hover">
                  <FileWarning className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="font-serif text-base font-semibold text-navy-deep"
                  >
                    Resume PDF Not Added Yet
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Download activates automatically once placed
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowResumeInfo(false)}
                aria-label="Close dialog"
                className="rounded-lg p-1 text-text-secondary hover:bg-bg-secondary hover:text-navy-deep"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              Place your resume file at{" "}
              <code className="rounded bg-bg-secondary px-1.5 py-0.5 font-mono text-xs text-navy-deep">
                public/resume.pdf
              </code>{" "}
              and the Download Resume button will serve it as{" "}
              <code className="rounded bg-bg-secondary px-1.5 py-0.5 font-mono text-xs text-navy-deep">
                {PORTFOLIO_CONFIG.personal.resume.downloadFilename}
              </code>
              .
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowResumeInfo(false)}
                className="rounded-xl bg-gold-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-gold-hover"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
