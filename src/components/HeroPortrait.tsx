"use client";

import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { useSafeReducedMotion } from "./MotionPrimitives";

interface HeroPortraitProps {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  glowX: MotionValue<number>;
  glowY: MotionValue<number>;
}

export function HeroPortrait({
  parallaxX,
  parallaxY,
  glowX,
  glowY,
}: HeroPortraitProps) {
  const prefersReduced = useSafeReducedMotion();
  const { scrollY } = useScroll();
  const scrollParallaxY = useTransform(
    scrollY,
    [0, 500],
    [0, prefersReduced ? 0 : 22]
  );

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        duration: prefersReduced ? 0 : 0.7,
        delay: prefersReduced ? 0 : 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ y: scrollParallaxY }}
      className="relative mx-auto w-full max-w-[310px] sm:max-w-[350px] md:max-w-[375px] lg:max-w-[400px]"
    >
      {/* Subtle Gold Ambient Glow */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX, y: glowY }}
        animate={
          prefersReduced
            ? { opacity: 0.35 }
            : {
                opacity: [0.28, 0.45, 0.28],
                scale: [0.98, 1.02, 0.98],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -inset-5 rounded-[32px] bg-gold-light/40 blur-2xl"
      />

      {/* Decorative Deep Navy & Gold Corner Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -bottom-3 h-full w-full rounded-[28px] border border-gold-border/80 bg-navy-deep/[0.03]"
      />

      {/* Gentle Floating Wrapper + Subtle Mouse Parallax */}
      <motion.div
        style={{ x: parallaxX, y: parallaxY }}
        animate={
          prefersReduced
            ? { y: 0 }
            : {
                y: [0, -6, 0],
              }
        }
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="group relative"
      >
        {/* Premium White & Deep Navy Container with Thin Gold Outline */}
        <div className="relative rounded-[26px] border border-gold-primary/60 bg-bg-card p-2 shadow-[0_24px_48px_-16px_rgba(8,20,38,0.16)] transition-colors duration-300 group-hover:border-gold-primary">
          <div className="relative overflow-hidden rounded-[18px] border border-navy-deep/10 bg-navy-deep">
            <motion.div
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0.85, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: prefersReduced ? 0 : 0.85,
                delay: prefersReduced ? 0 : 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative aspect-[4/4.4] w-full overflow-hidden"
            >
              <Image
                src={PORTFOLIO_CONFIG.profileImage.src}
                alt={PORTFOLIO_CONFIG.profileImage.alt}
                fill
                priority
                sizes="(max-width: 640px) 310px, (max-width: 1024px) 375px, 400px"
                className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />

              {/* Subtle Bottom Navy Vignette for Caption Readability */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,20,38,0.78)_0%,rgba(8,20,38,0.12)_32%,transparent_55%)]"
              />
            </motion.div>

            {/* Refined Deep Navy Studio Caption Bar */}
            <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-gold-light/30 bg-navy-deep/90 px-3.5 py-2.5 backdrop-blur-md">
              <div className="min-w-0">
                <p className="truncate font-serif text-xs font-semibold text-white">
                  {PORTFOLIO_CONFIG.brand.fullName}
                </p>
                <p className="truncate font-mono text-[10px] text-gold-light">
                  B.Tech CSE • Full-Stack &amp; Python
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-gold-primary/45 bg-gold-primary/15 px-2.5 py-1 font-mono text-[10px] font-medium text-gold-light">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-primary" />
                Aditya University
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
