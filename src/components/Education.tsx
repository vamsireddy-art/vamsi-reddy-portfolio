import { GraduationCap } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { Reveal, SectionHeader } from "./MotionPrimitives";

export function Education() {
  return (
    <section id="education" className="border-t border-border-subtle py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 / Academics"
          title="Education"
          subtitle="Academic foundation in Computer Science Engineering and foundational sciences."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PORTFOLIO_CONFIG.education.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-primary/45 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent-primary/30 bg-accent-primary/10 px-3 py-1 font-mono text-xs font-semibold text-accent-highlight">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {edu.level}
                    </span>
                    <span className="font-mono text-xs text-text-secondary">
                      {edu.duration}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-text-primary">
                    {edu.institution}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                    {edu.degree}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-border-subtle pt-4">
                  <span className="text-xs uppercase tracking-wider text-text-secondary">
                    Academic Score
                  </span>
                  <span className="font-mono text-sm font-semibold text-accent-secondary">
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
