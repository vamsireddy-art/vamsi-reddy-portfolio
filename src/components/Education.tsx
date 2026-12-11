import { GraduationCap } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Education() {
  return (
    <section
      id="education"
      className="border-t border-border-subtle bg-bg-primary py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 / Academics"
          title="Education"
          subtitle="Academic foundation in Computer Science Engineering and foundational sciences."
        />

        <div className="relative space-y-8 pl-7 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-[2px] before:bg-gradient-to-b before:from-navy-deep before:via-navy-secondary/60 before:to-gold-border sm:pl-11 sm:before:left-[15px]">
          {PORTFOLIO_CONFIG.education.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.08}>
              <div className="group relative flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg-card p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-primary hover:shadow-md hover:shadow-navy-deep/5 sm:p-7">
                {/* Gold Timeline Marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-gold-primary bg-bg-card shadow-xs sm:-left-[37px]"
                >
                  <span className="h-2 w-2 rounded-full bg-gold-primary" />
                </span>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-gold-border bg-gold-light/20 px-3 py-1 font-mono text-xs font-semibold text-navy-deep">
                      <GraduationCap className="h-3.5 w-3.5 text-gold-hover" />
                      {edu.level}
                    </span>
                    <span className="font-mono text-xs font-medium text-text-secondary">
                      {edu.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 font-serif text-xl font-semibold text-navy-deep">
                    {edu.institution}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary sm:text-base">
                    {edu.degree}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-border-subtle pt-4">
                  <span className="text-xs font-medium uppercase tracking-wider text-text-secondary">
                    Academic Score
                  </span>
                  <span className="rounded-lg border border-gold-border bg-gold-light/15 px-3 py-1 font-mono text-sm font-semibold text-navy-deep">
                    {edu.score}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
