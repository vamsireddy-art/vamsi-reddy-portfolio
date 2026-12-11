import { Briefcase, Sparkles } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border-subtle py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 / Experience"
          title="Experience & Technical Activities"
          subtitle="Practical industry exposure and collaborative technical problem-solving."
        />

        <div className="relative space-y-8 pl-6 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-gradient-to-b before:from-accent-primary before:via-accent-secondary before:to-transparent sm:pl-10 sm:before:left-[15px]">
          {PORTFOLIO_CONFIG.experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <div className="relative rounded-2xl border border-border-subtle bg-bg-card p-6 transition-all duration-300 hover:border-accent-primary/45 sm:p-7">
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[21px] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent-primary bg-bg-primary sm:-left-[33px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent-secondary" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-accent-highlight">
                      {idx === 0 ? (
                        <Briefcase className="h-3.5 w-3.5" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      <span>{item.organization}</span>
                    </div>
                    <h3 className="mt-1.5 text-xl font-semibold text-text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-text-secondary">
                      {item.role}
                    </p>
                  </div>

                  <span className="rounded-full border border-accent-primary/30 bg-accent-primary/10 px-3 py-1 font-mono text-xs font-medium text-accent-highlight">
                    {item.duration}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-border-subtle bg-bg-elevated/70 px-2.5 py-1 text-xs text-text-secondary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
