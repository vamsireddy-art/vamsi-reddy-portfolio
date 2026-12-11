"use client";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUp } from "lucide-react";

const emptySubscribe = () => () => {};

/**
 * Returns `false` during SSR and initial hydration to guarantee matching markup,
 * then reflects `prefers-reduced-motion` on the client.
 */
export function useSafeReducedMotion(): boolean {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const prefersReduced = useReducedMotion();
  return isClient && Boolean(prefersReduced);
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="motion-reduce:hidden fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left bg-gold-primary"
      style={{ scaleX }}
    />
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-border bg-navy-deep text-gold-light shadow-lg shadow-navy-deep/15 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-primary hover:bg-navy-secondary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const prefersReduced = useSafeReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: prefersReduced ? 0 : 0.5,
        delay: prefersReduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <div className="mb-2.5 flex items-center gap-3">
        <span className="h-px w-6 bg-gold-primary" aria-hidden="true" />
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-gold-hover">
          {eyebrow}
        </p>
      </div>
      <h2 className="font-serif text-3xl font-semibold tracking-tight text-navy-deep sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-text-secondary sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
