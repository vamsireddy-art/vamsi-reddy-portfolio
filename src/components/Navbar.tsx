"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { useSafeReducedMotion } from "./MotionPrimitives";

export function Navbar() {
  const prefersReduced = useSafeReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = PORTFOLIO_CONFIG.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "glass-nav border-b border-border-subtle shadow-[0_4px_20px_-8px_rgba(8,20,38,0.08)]"
          : "border-b border-transparent bg-bg-primary/75 backdrop-blur-md"
      )}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 rounded-lg px-1 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
        >
          <span className="relative inline-flex h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-gold-border bg-navy-deep shadow-sm transition-colors group-hover:border-gold-primary">
            <Image
              src="/images/vr-icon.png"
              alt="VR Monogram"
              fill
              sizes="36px"
              className="object-cover"
            />
          </span>
          <span className="hidden font-serif text-base font-semibold tracking-tight text-navy-deep sm:inline-block">
            Vamsi Reddy
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {PORTFOLIO_CONFIG.navigation.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary",
                  isActive
                    ? "text-navy-deep"
                    : "text-text-secondary hover:text-navy-deep"
                )}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={
                      prefersReduced
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                    aria-hidden="true"
                    className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-primary"
                  />
                ) : null}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-navy-deep transition-colors hover:border-gold-primary hover:text-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen ? (
        <div
          id="mobile-nav-menu"
          className="glass-nav border-t border-border-subtle px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {PORTFOLIO_CONFIG.navigation.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "border border-gold-border bg-gold-light/20 text-navy-deep"
                      : "text-text-secondary hover:bg-bg-secondary hover:text-navy-deep"
                  )}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-primary" />
                  ) : null}
                </a>
              );
            })}
          </div>
        </div>
      ) : null}
    </header>
  );
}
