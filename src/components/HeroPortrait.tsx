"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { Code2, Sparkles } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";

interface HeroPortraitProps {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  glowX: MotionValue<number>;
  glowY: MotionValue<number>;
  badgeX: MotionValue<number>;
  badgeY: MotionValue<number>;
}

export function HeroPortrait({
  parallaxX,
  parallaxY,
  glowX,
  glowY,
  badgeX,
  badgeY,
}: HeroPortraitProps) {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollParallaxY = useTransform(scrollY, [0, 500], [0, prefersReduced ? 0 : 32]);

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ y: scrollParallaxY }}
      className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px] md:max-w-[390px] lg:max-w-[420px]"
    >
      {/* Ambient Purple & Electric-Blue Studio Glow (moves independently on mouse) */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: glowX, y: glowY }}
        animate={
          prefersReduced
            ? undefined
            : {
                opacity: [0.55, 0.8, 0.55],
                scale: [0.98, 1.04, 0.98],
              }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-6 rounded-[36px] bg-gradient-to-tr from-accent-primary/35 via-accent-highlight/15 to-accent-secondary/35 blur-2xl"
      />

      {/* Subtle Floating Wrapper + Mouse Parallax */}
      <motion.div
        style={prefersReduced ? undefined : { x: parallaxX, y: parallaxY }}
        animate={
          prefersReduced
            ? undefined
            : {
                y: [0, -7, 0],
              }
        }
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="group relative"
      >
        {/* Animated Purple-Blue Gradient Border */}
        <div className="animate-gradient-border relative rounded-[28px] bg-gradient-to-br from-accent-primary/80 via-accent-secondary/60 to-accent-highlight/80 p-[1.5px] shadow-2xl shadow-accent-primary/15">
          {/* Dark Charcoal Studio Surface */}
          <div className="relative overflow-hidden rounded-[26.5px] bg-[#0B0D14]">
            {/* Portrait Image (original facial identity preserved, no distortion) */}
            <div className="relative aspect-[4/4.4] w-full overflow-hidden">
              <Image
                src={PORTFOLIO_CONFIG.profileImage.src}
                alt={PORTFOLIO_CONFIG.profileImage.alt}
                fill
                priority
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 390px, 420px"
                className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
              />

              {/* Subtle Studio Rim & Vignette Lighting Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(56,189,248,0.12),transparent_42%),radial-gradient(circle_at_18%_25%,rgba(139,92,246,0.14),transparent_45%),linear-gradient(to_top,rgba(8,9,13,0.72)_0%,transparent_34%)]"
              />
            </div>

            {/* Minimal Studio Caption Strip */}
            <div className="absolute inset-x-3.5 bottom-3.5 flex items-center justify-between rounded-xl border border-white/10 bg-[#0D1019]/80 px-3.5 py-2.5 backdrop-blur-md">
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-slate-100">
                  {PORTFOLIO_CONFIG.brand.fullName}
                </p>
                <p className="truncate font-mono text-[10px] text-slate-400">
                  B.Tech CSE • Full-Stack &amp; Python
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Available
              </span>
            </div>
          </div>
        </div>

        {/* Floating Depth Accent Chip - Top Left */}
        <motion.div
          style={prefersReduced ? undefined : { x: badgeX, y: badgeY }}
          className="pointer-events-none absolute -left-3 top-6 hidden items-center gap-2 rounded-xl border border-border-subtle bg-bg-card/90 px-3 py-2 shadow-xl backdrop-blur-md sm:flex"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-primary/15 text-accent-highlight">
            <Code2 className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-text-primary">Full-Stack</p>
            <p className="font-mono text-[9px] text-text-secondary">MERN &amp; Next.js</p>
          </div>
        </motion.div>

        {/* Floating Depth Accent Chip - Top Right */}
        <motion.div
          style={prefersReduced ? undefined : { x: glowX, y: glowY }}
          className="pointer-events-none absolute -right-3 bottom-24 hidden items-center gap-2 rounded-xl border border-border-subtle bg-bg-card/90 px-3 py-2 shadow-xl backdrop-blur-md sm:flex"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-secondary/15 text-accent-secondary">
            <Sparkles className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[11px] font-semibold text-text-primary">Python &amp; AI</p>
            <p className="font-mono text-[9px] text-text-secondary">Practical Apps</p>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
