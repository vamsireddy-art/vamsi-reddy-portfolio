import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-bg-secondary/60 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-mono text-sm font-bold text-text-primary">
            VMR<span className="text-accent-primary">.</span>
          </p>
          <p className="mt-1 text-xs text-text-secondary">
            © 2026 {PORTFOLIO_CONFIG.brand.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${PORTFOLIO_CONFIG.personal.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-accent-primary/50 hover:text-text-primary"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={PORTFOLIO_CONFIG.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-accent-primary/50 hover:text-text-primary"
          >
            <LinkedInIcon className="h-4 w-4" />
          </a>
          <a
            href={PORTFOLIO_CONFIG.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-accent-primary/50 hover:text-text-primary"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
