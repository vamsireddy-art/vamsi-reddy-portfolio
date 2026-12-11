import { Briefcase, Sparkles } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Experience() {
  return (
    <section
      id="experience"
      className="border-t border-border-subtle bg-bg-primary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 / Experience"
          title="Experience & Technical Activities"
          subtitle="Practical industry exposure and collaborative technical problem-solving."
        />

        <div className="relative space-y-8 pl-7 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[2px] before:bg-gradient-to-b before:from-navy-deep before:via-navy-secondary/60 before:to-gold-border sm:pl-11 sm:before:left-[15px]">
          {PORTFOLIO_CONFIG.experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <div className="group relative rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-primary hover:shadow-md hover:shadow-navy-deep/5 sm:p-7">
                {/* Gold Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold-primary bg-bg-card shadow-xs sm:-left-[37px]"
                >
                  <span className="h-2 w-2 rounded-full bg-gold-primary" />
                </span>

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gold-hover">
                      {idx === 0 ? (
                        <Briefcase className="h-3.5 w-3.5" />
                      ) : (
                        <Sparkles className="h-3.5 w-3.5" />
                      )}
                      <span>{item.organization}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-xl font-semibold text-navy-deep">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-navy-secondary">
                      {item.role}
                    </p>
                  </div>

                  <span className="rounded-full border border-gold-border bg-gold-light/20 px-3.5 py-1 font-mono text-xs font-semibold text-navy-deep">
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
                      className="rounded-lg border border-border-subtle bg-bg-primary px-3 py-1 text-xs font-medium text-navy-secondary"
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
