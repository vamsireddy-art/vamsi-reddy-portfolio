"use client";

import { useEffect, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Download,
  FileWarning,
  Mail,
  X,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { HeroPortrait } from "./HeroPortrait";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

export function Hero({ hasResume }: { hasResume: boolean }) {
  const prefersReduced = useReducedMotion();
  const roles = PORTFOLIO_CONFIG.personal.rotatingRoles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [showResumeInfo, setShowResumeInfo] = useState(false);

  // Lightweight mouse-move parallax values (no React re-renders)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothX = useSpring(rawMouseX, { stiffness: 90, damping: 22, mass: 0.5 });
  const smoothY = useSpring(rawMouseY, { stiffness: 90, damping: 22, mass: 0.5 });

  // Different speeds per layer for natural depth
  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const glowX = useTransform(smoothX, [-0.5, 0.5], [16, -16]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const badgeX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const badgeY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [roles.length]);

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
      className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-14 sm:py-20"
    >
      {/* Subtle architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: glowX, y: glowY }}
        className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-accent-primary/14 blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: portraitX, y: portraitY }}
        className="pointer-events-none absolute bottom-0 right-1/5 h-80 w-80 rounded-full bg-accent-secondary/10 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-12 md:gap-8 lg:gap-12 lg:px-8">
        {/* Left Identity & CTA Column */}
        <div className="text-center md:col-span-7 md:text-left">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card/80 px-3.5 py-1.5 font-mono text-xs font-medium tracking-[0.18em] text-accent-highlight">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary" />
              {PORTFOLIO_CONFIG.personal.greeting}
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              <span className="block">{PORTFOLIO_CONFIG.personal.firstName}</span>
              <span className="mt-1 block text-gradient">
                {PORTFOLIO_CONFIG.personal.lastName}
              </span>
            </h1>

            <p className="mt-4 font-mono text-xs font-medium tracking-wide text-text-secondary sm:text-sm">
              {PORTFOLIO_CONFIG.brand.heroRoleTagline}
            </p>

            <div className="mt-4 flex h-8 items-center justify-center gap-2 text-sm font-medium text-text-primary md:justify-start sm:text-base">
              <span className="text-text-secondary">Currently focused as</span>
              <div className="relative inline-flex h-7 items-center overflow-hidden rounded-md border border-accent-primary/30 bg-accent-primary/10 px-2.5 font-mono text-xs text-accent-highlight sm:text-sm">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <h2 className="mx-auto mt-6 max-w-2xl text-xl font-semibold leading-snug text-text-primary md:mx-0 sm:text-2xl">
              {PORTFOLIO_CONFIG.personal.headline}
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-secondary md:mx-0">
              {PORTFOLIO_CONFIG.personal.supportingDescription}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 md:justify-start">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-primary to-accent-secondary px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-accent-primary/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              >
                Explore My Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              {hasResume ? (
                <a
                  href={PORTFOLIO_CONFIG.personal.resume.publicPath}
                  download={PORTFOLIO_CONFIG.personal.resume.downloadFilename}
                  className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-card px-5 py-3 text-sm font-semibold text-text-primary transition-all hover:-translate-y-0.5 hover:border-accent-primary/50 hover:bg-bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                >
                  <Download className="h-4 w-4 text-accent-highlight" />
                  Download Resume
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowResumeInfo(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-card px-5 py-3 text-sm font-semibold text-text-primary transition-all hover:-translate-y-0.5 hover:border-accent-primary/50 hover:bg-bg-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                >
                  <Download className="h-4 w-4 text-accent-highlight" />
                  Download Resume
                </button>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-transparent px-5 py-3 text-sm font-semibold text-text-secondary transition-colors hover:border-text-secondary/50 hover:text-text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              >
                <Mail className="h-4 w-4" />
                Let&apos;s Connect
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex items-center justify-center gap-4 md:justify-start">
              <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                Connect
              </span>
              <div className="h-px w-8 bg-border-subtle" />
              <a
                href={PORTFOLIO_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-all hover:-translate-y-0.5 hover:border-accent-primary/50 hover:text-accent-highlight"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-all hover:-translate-y-0.5 hover:border-accent-primary/50 hover:text-accent-highlight"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Cinematic Developer Portrait */}
        <div className="md:col-span-5">
          <HeroPortrait
            parallaxX={portraitX}
            parallaxY={portraitY}
            glowX={glowX}
            glowY={glowY}
            badgeX={badgeX}
            badgeY={badgeY}
          />
        </div>
      </div>

      {/* Modal when public/resume.pdf is not yet added */}
      {showResumeInfo ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-primary/15 text-accent-highlight">
                  <FileWarning className="h-5 w-5" />
                </div>
                <div>
                  <h3
                    id="resume-modal-title"
                    className="text-base font-semibold text-text-primary"
                  >
                    Resume PDF Not Added Yet
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Download will activate automatically once placed
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowResumeInfo(false)}
                aria-label="Close dialog"
                className="rounded-lg p-1 text-text-secondary hover:bg-bg-elevated hover:text-text-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              Place your resume file at{" "}
              <code className="rounded bg-bg-elevated px-1.5 py-0.5 font-mono text-xs text-accent-highlight">
                public/resume.pdf
              </code>{" "}
              and the Download Resume button will serve it as{" "}
              <code className="rounded bg-bg-elevated px-1.5 py-0.5 font-mono text-xs text-text-primary">
                {PORTFOLIO_CONFIG.personal.resume.downloadFilename}
              </code>
              .
            </p>
            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowResumeInfo(false)}
                className="rounded-lg bg-accent-primary px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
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
