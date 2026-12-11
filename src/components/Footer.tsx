"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { Mail } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";

const emptySubscribe = () => () => {};

export function Footer() {
  const currentYear = useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );

  return (
    <footer className="border-t border-navy-secondary bg-navy-deep py-12 text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-start">
          {/* Brand & Short Description */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-2.5">
              <span className="relative inline-flex h-9 w-9 shrink-0 overflow-hidden rounded-lg border border-gold-primary/40 bg-navy-secondary">
                <Image
                  src="/images/vr-icon.png"
                  alt="VR Monogram"
                  fill
                  sizes="36px"
                  className="object-cover"
                />
              </span>
              <span className="font-serif text-lg font-semibold text-white">
                {PORTFOLIO_CONFIG.brand.fullName}
              </span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-muted">
              Full-Stack Developer, Computer Science Engineering student, and Python Developer building practical, modern web applications.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-gold-light">
              Quick Links
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {PORTFOLIO_CONFIG.navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-text-muted transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-gold-light">
              Connect
            </p>
            <div className="mt-3 flex items-center gap-3">
              <a
                href={`mailto:${PORTFOLIO_CONFIG.personal.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-navy-secondary text-gold-light transition-colors hover:border-gold-primary hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-navy-secondary text-gold-light transition-colors hover:border-gold-primary hover:text-white"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
              <a
                href={PORTFOLIO_CONFIG.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-navy-secondary text-gold-light transition-colors hover:border-gold-primary hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-text-muted sm:flex-row">
          <p>
            © {currentYear} {PORTFOLIO_CONFIG.brand.fullName}. All rights reserved.
          </p>
          <p className="text-gold-light/80">
            Crafted with Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
